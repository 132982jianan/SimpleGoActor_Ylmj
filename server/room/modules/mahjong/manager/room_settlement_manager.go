package manager

import (
	"fmt"

	"google.golang.org/protobuf/proto"

	"simplegoactor/server/common/db"
	"simplegoactor/server/common/db/mahjong"
	"simplegoactor/server/common/define"
	"simplegoactor/server/common/mongo"
	"simplegoactor/server/common/proto/clientpb"
	roomactor "simplegoactor/server/room/modules/mahjong/actor"
	"simplegoactor/server/room/modules/mahjong/model"
	"simplegoactor/server/room/modules/mahjong/util"
)

/*
麻将小局与大局结算管理器（完整还原血战到底 xzdd + 血流成河 xlch 算分、呼叫转移、查大叫、退税与录像归档）
*/
type RoomSettlementManager struct {
	roomPushManager      *RoomPushManager      `inject:""` //广播小局结算与大局总结算 RoomRoundOverPush
	roomProtoManager     *RoomProtoManager     `inject:""` //转换胡牌明细与大局战绩摘要 Protobuf
	roomLifecycleManager *RoomLifecycleManager `inject:""` //持久化房间跨局镜像与完结销毁清理
}

/*
功能: DoRoundOver 执行单小局结算（算番、查大叫、退税、写 DbGameRecord、更新大局累计分、推送结算并判定大局完结）
*/
func (roomSettlementManager *RoomSettlementManager) DoRoundOver(
	roomActor *roomactor.RoomActor,
	forceEnd bool,
) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return
	}
	game := room.Game

	// 1. 若存在进行中的牌局且非强解无牌局状态，按玩法执行精准结算
	var pbResults []*clientpb.RoundSeatResult
	var dbResults []mahjong.SeatRoundResult
	if game != nil {
		if !forceEnd {
			if room.Conf.GameType == int32(clientpb.GameType_GAME_TYPE_XLCH) {
				roomSettlementManager.calculateResultXlch(room, game)
			} else {
				roomSettlementManager.calculateResultXzdd(room, game)
			}
		}

		// 汇总各座位本局得分与跨局统计
		pbResults = make([]*clientpb.RoundSeatResult, 4)
		dbResults = make([]mahjong.SeatRoundResult, 4)
		for i := int32(0); i < 4; i++ {
			rs := room.Seats[i]
			gs := game.Seats[i]
			rs.Score += gs.RoundScore
			rs.Ready = rs.IsBot

			rs.NumAnGang += int32(len(gs.AnGangs))
			rs.NumMingGang += int32(len(gs.DianGangs) + len(gs.WanGangs))

			pbActions := make([]*clientpb.RoundActionItem, 0, len(gs.Actions))
			dbActions := make([]mahjong.RoundActionRecord, 0, len(gs.Actions))
			for _, ac := range gs.Actions {
				if ac.StateNop {
					continue
				}
				pbActions = append(pbActions, &clientpb.RoundActionItem{
					ActionType: ac.ActionType,
					Targets:    append([]int32(nil), ac.Targets...),
					Score:      ac.Score,
				})
				dbActions = append(dbActions, mahjong.RoundActionRecord{
					ActionType: int32(ac.ActionType),
					Targets:    append([]int32(nil), ac.Targets...),
					Score:      ac.Score,
				})
			}

			pbResults[i] = &clientpb.RoundSeatResult{
				SeatIndex:    i,
				PlayerId:     rs.PlayerID,
				Nickname:     rs.Nickname,
				Holds:        util.CopySortedTiles(gs.Holds),
				Pengs:        append([]int32(nil), gs.Pengs...),
				AnGangs:      append([]int32(nil), gs.AnGangs...),
				DianGangs:    append([]int32(nil), gs.DianGangs...),
				WanGangs:     append([]int32(nil), gs.WanGangs...),
				Score:        gs.RoundScore,
				TotalScore:   rs.Score,
				Hued:         gs.Hued,
				Pattern:      gs.Pattern,
				Fan:          gs.Fan,
				NumOfGen:     gs.NumOfGen,
				IsQingYiSe:   gs.IsQingYiSe,
				IsMenQing:    gs.IsMenQing,
				IsZhongZhang: gs.IsZhongZhang,
				IsJinGouHu:   gs.IsJinGouHu,
				IsHaiDiHu:    gs.IsHaiDiHu,
				IsTianHu:     gs.IsTianHu,
				IsDiHu:       gs.IsDiHu,
				IsGangHu:     gs.IsGangHu,
				IsQiangGang:  gs.IsQiangGangHu,
				Actions:      pbActions,
				HuInfoList:   roomSettlementManager.roomProtoManager.BuildHuDetailListProto(gs.HuInfoList),
			}
			dbResults[i] = mahjong.SeatRoundResult{
				SeatIndex:    i,
				PlayerID:     rs.PlayerID,
				Nickname:     rs.Nickname,
				Holds:        util.CopySortedTiles(gs.Holds),
				Pengs:        append([]int32(nil), gs.Pengs...),
				AnGangs:      append([]int32(nil), gs.AnGangs...),
				DianGangs:    append([]int32(nil), gs.DianGangs...),
				WanGangs:     append([]int32(nil), gs.WanGangs...),
				Score:        gs.RoundScore,
				TotalScore:   rs.Score,
				Hued:         gs.Hued,
				Pattern:      int32(gs.Pattern),
				Fan:          gs.Fan,
				NumOfGen:     gs.NumOfGen,
				IsQingYiSe:   gs.IsQingYiSe,
				IsMenQing:    gs.IsMenQing,
				IsZhongZhang: gs.IsZhongZhang,
				IsJinGouHu:   gs.IsJinGouHu,
				IsHaiDiHu:    gs.IsHaiDiHu,
				IsTianHu:     gs.IsTianHu,
				IsDiHu:       gs.IsDiHu,
				IsGangHu:     gs.IsGangHu,
				IsQiangGang:  gs.IsQiangGangHu,
				Actions:      dbActions,
				HuInfoList:   append([]mahjong.HuDetailRecord(nil), gs.HuInfoList...),
			}
		}

		// 确定下局庄家（首个胡牌者接庄；若无人胡则保持原庄或轮庄）
		if game.FirstHuSeat >= 0 && game.FirstHuSeat < 4 {
			room.NextButton = game.FirstHuSeat
		}
	}

	// 2. 判定整场大局是否结束（打满局数或强制解散）
	isRoomOver := forceEnd || room.NumOfGames >= room.Conf.MaxGames

	// 3. 写入单小局战绩与完整录像回放至 MongoDB db_game_record（修复原版 update_game_result 判空写反 Bug）
	if game != nil && mongo.Db.DbGameRecord != nil {
		playerIDs := make([]int64, 0, 4)
		for i := 0; i < 4; i++ {
			if room.Seats[i].PlayerID > 0 {
				playerIDs = append(playerIDs, room.Seats[i].PlayerID)
			}
		}
		recordID := fmt.Sprintf("%s_%d", room.RoomUUID, game.GameIndex)
		_ = mongo.Db.DbGameRecord.Replace(recordID, &db.DbGameRecord{
			RecordID:      recordID,
			RoomUUID:      room.RoomUUID,
			RoomID:        room.RoomID,
			GameIndex:     game.GameIndex,
			GameType:      room.Conf.GameType,
			PlayerIDs:     playerIDs,
			BaseInfo:      game.BaseInfoSnapshot,
			ActionRecords: append([]int32(nil), game.ActionRecords...),
			Result:        dbResults,
			Archived:      isRoomOver,
			CreateTime:    game.CreateTime,
		})
	}

	// 4. 若整场大局结束，归档该房间全部历史小局并组装大局总结算统计
	var finalStats []*clientpb.RoomFinalSeatStat
	var historySummaryRaw []byte
	if isRoomOver {
		finalStats = make([]*clientpb.RoomFinalSeatStat, 4)
		for i := int32(0); i < 4; i++ {
			rs := room.Seats[i]
			finalStats[i] = &clientpb.RoomFinalSeatStat{
				SeatIndex:   i,
				PlayerId:    rs.PlayerID,
				Nickname:    rs.Nickname,
				TotalScore:  rs.Score,
				NumZimo:     rs.NumZiMo,
				NumJiePao:   rs.NumJiePao,
				NumDianPao:  rs.NumDianPao,
				NumAnGang:   rs.NumAnGang,
				NumMingGang: rs.NumMingGang,
				NumChaJiao:  rs.NumChaJiao,
			}
		}
		if room.NumOfGames > 0 {
			historySummaryRaw, _ = proto.Marshal(roomSettlementManager.roomProtoManager.BuildHistorySummaryProto(room))
			archiveRoomGameRecords(room.RoomUUID)
		}
	}

	// 5. 广播小局结算（大局结束时附带 final_stats），并清理本局运行态
	room.Game = nil
	room.Dissolve = nil
	roomSettlementManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_ROUND_OVER_PUSH, &clientpb.RoomRoundOverPush{
		IsRoomOver: isRoomOver,
		ForceEnd:   forceEnd,
		Results:    pbResults,
		FinalStats: finalStats,
	}, define.MahjongSeatNone)

	if isRoomOver {
		refund := !room.CostPaid && room.CostGems > 0
		roomSettlementManager.roomLifecycleManager.DestroyRoomAndCleanup(roomActor, refund, "未开局解散退还房卡", historySummaryRaw)
	} else {
		roomSettlementManager.roomLifecycleManager.PersistRoomMirror(room)
	}
}

/*
功能: calculateResultXzdd 血战到底单小局精准结算（番型、根、杠分、呼叫转移、流局查大叫与未听退税）
*/
func (roomSettlementManager *RoomSettlementManager) calculateResultXzdd(room *model.RoomModel, game *model.RoundGameModel) {
	needCha := needChaDaJiao(game)
	if needCha {
		applyChaDaJiaoXzdd(game, room.Conf)
	}

	baseScore := room.Conf.BaseScore
	numOfHued := 0
	for i := 0; i < 4; i++ {
		if game.Seats[i].Hued {
			numOfHued++
		}
	}

	for i := int32(0); i < 4; i++ {
		gs := game.Seats[i]
		rs := room.Seats[i]

		if isSeatTingedOrHued(gs) {
			// 计算自身胡牌总番数与标志位
			eval := util.EvaluateHuPatternAndFan(
				gs, room.Conf, gs.Pattern, gs.Fan,
				false, gs.IsHaiDiHu, gs.IsTianHu, gs.IsDiHu, gs.IsGangHu, gs.IsQiangGangHu,
			)
			gs.Pattern = eval.Pattern
			gs.NumOfGen = eval.NumOfGen
			gs.IsQingYiSe = eval.IsQingYiSe
			gs.IsMenQing = eval.IsMenQing
			gs.IsZhongZhang = eval.IsZhongZhang
			gs.IsJinGouHu = eval.IsJinGouHu

			additionalScore := int32(0)
			finalFan := eval.Fan

			for _, ac := range gs.Actions {
				switch ac.ActionType {
				case clientpb.RoundActionType_ROUND_ACTION_FANG_GANG:
					if len(ac.Targets) > 0 {
						ts := game.Seats[ac.Targets[0]]
						if needCha && !ts.Hued && !isSeatTingedOrHued(ts) {
							ac.StateNop = true
						}
					}
				case clientpb.RoundActionType_ROUND_ACTION_AN_GANG,
					clientpb.RoundActionType_ROUND_ACTION_WAN_GANG,
					clientpb.RoundActionType_ROUND_ACTION_DIAN_GANG:
					if !ac.StateNop {
						unitScore := ac.Score * baseScore
						additionalScore += int32(len(ac.Targets)) * unitScore
						for _, targetIdx := range ac.Targets {
							game.Seats[targetIdx].RoundScore -= unitScore
						}
					}
				case clientpb.RoundActionType_ROUND_ACTION_ZHUAN_YU:
					if ac.RefAction != nil && ac.OwnerSeat >= 0 && ac.OwnerSeat < 4 && isSeatTingedOrHued(game.Seats[ac.OwnerSeat]) {
						ref := ac.RefAction
						unitScore := ref.Score * baseScore
						total := int32(len(ref.Targets)) * unitScore
						additionalScore += total
						if ref.PayTimes == 0 {
							for _, targetIdx := range ref.Targets {
								game.Seats[targetIdx].RoundScore -= unitScore
							}
						} else {
							game.Seats[ac.OwnerSeat].RoundScore -= total
						}
						ref.PayTimes++
					}
				case clientpb.RoundActionType_ROUND_ACTION_ZI_MO,
					clientpb.RoundActionType_ROUND_ACTION_JIE_PAO,
					clientpb.RoundActionType_ROUND_ACTION_GANG_HUA,
					clientpb.RoundActionType_ROUND_ACTION_DIAN_GANG_HUA,
					clientpb.RoundActionType_ROUND_ACTION_GANG_PAO_HU,
					clientpb.RoundActionType_ROUND_ACTION_QIANG_GANG_HU,
					clientpb.RoundActionType_ROUND_ACTION_CHA_DA_JIAO:
					actionFan := finalFan
					extraBase := int32(0)
					if ac.IsZimo {
						if room.Conf.ZimoRule == define.ZimoRuleAddBase {
							extraBase = baseScore
						} else if room.Conf.ZimoRule == define.ZimoRuleAddFan {
							actionFan++
						}
						rs.NumZiMo++
					} else if ac.ActionType != clientpb.RoundActionType_ROUND_ACTION_CHA_DA_JIAO {
						rs.NumJiePao++
					}
					unitScore := util.ComputeFanScore(baseScore, room.Conf.MaxFan, actionFan) + extraBase
					ac.Score = unitScore * int32(len(ac.Targets))
					gs.RoundScore += ac.Score
					for _, targetIdx := range ac.Targets {
						game.Seats[targetIdx].RoundScore -= unitScore
						if targetIdx != i {
							if ac.ActionType == clientpb.RoundActionType_ROUND_ACTION_CHA_DA_JIAO {
								room.Seats[targetIdx].NumChaJiao++
							} else if !ac.IsZimo {
								room.Seats[targetIdx].NumDianPao++
							}
						}
					}
					if actionFan > finalFan {
						finalFan = actionFan
					}
				}
			}

			if room.Conf.MaxFan > 0 && finalFan > room.Conf.MaxFan {
				finalFan = room.Conf.MaxFan
			}
			gs.RoundScore += additionalScore
			if gs.Pattern != clientpb.HuPattern_HU_PATTERN_NONE {
				gs.Fan = finalFan
			}
		} else {
			// 未胡且未下叫：若不足 3 家胡牌则查叫退税（作废其全部杠分），否则 3 家已胡时保留杠分
			for _, ac := range gs.Actions {
				if ac.ActionType == clientpb.RoundActionType_ROUND_ACTION_AN_GANG ||
					ac.ActionType == clientpb.RoundActionType_ROUND_ACTION_WAN_GANG ||
					ac.ActionType == clientpb.RoundActionType_ROUND_ACTION_DIAN_GANG {
					if numOfHued < 3 {
						ac.StateNop = true
					} else if !ac.StateNop {
						unitScore := ac.Score * baseScore
						gs.RoundScore += int32(len(ac.Targets)) * unitScore
						for _, targetIdx := range ac.Targets {
							game.Seats[targetIdx].RoundScore -= unitScore
						}
					}
				}
			}
		}
	}
}

/*
功能: calculateResultXlch 血流成河单小局精准结算（逐次胡牌记录独立算番累计 + 杠分 + 呼叫转移 + 查大叫）
*/
func (roomSettlementManager *RoomSettlementManager) calculateResultXlch(room *model.RoomModel, game *model.RoundGameModel) {
	needCha := needChaDaJiao(game)
	if needCha {
		applyChaDaJiaoXlch(game, room.Conf)
	}

	baseScore := room.Conf.BaseScore
	for i := int32(0); i < 4; i++ {
		gs := game.Seats[i]
		rs := room.Seats[i]

		if isSeatTingedOrHued(gs) {
			additionalScore := int32(0)
			for _, ac := range gs.Actions {
				switch ac.ActionType {
				case clientpb.RoundActionType_ROUND_ACTION_FANG_GANG:
					if len(ac.Targets) > 0 {
						ts := game.Seats[ac.Targets[0]]
						if needCha && !ts.Hued && !isSeatTingedOrHued(ts) {
							ac.StateNop = true
						}
					}
				case clientpb.RoundActionType_ROUND_ACTION_AN_GANG,
					clientpb.RoundActionType_ROUND_ACTION_WAN_GANG,
					clientpb.RoundActionType_ROUND_ACTION_DIAN_GANG:
					if !ac.StateNop {
						unitScore := ac.Score * baseScore
						additionalScore += int32(len(ac.Targets)) * unitScore
						for _, targetIdx := range ac.Targets {
							game.Seats[targetIdx].RoundScore -= unitScore
						}
					}
				case clientpb.RoundActionType_ROUND_ACTION_ZHUAN_YU:
					if ac.RefAction != nil && ac.OwnerSeat >= 0 && ac.OwnerSeat < 4 && isSeatTingedOrHued(game.Seats[ac.OwnerSeat]) {
						ref := ac.RefAction
						unitScore := ref.Score * baseScore
						total := int32(len(ref.Targets)) * unitScore
						additionalScore += total
						if ref.PayTimes == 0 {
							for _, targetIdx := range ref.Targets {
								game.Seats[targetIdx].RoundScore -= unitScore
							}
						} else {
							game.Seats[ac.OwnerSeat].RoundScore -= total
						}
						ref.PayTimes++
					}
				}
			}

			gs.IsQingYiSe = util.IsQingYiSe(gs)
			if room.Conf.MenQing {
				gs.IsMenQing = util.IsMenQing(gs)
			}
			if len(gs.Holds) == 1 || len(gs.Holds) == 2 {
				gs.IsJinGouHu = true
			}

			// 逐次结算血流成河每一次胡牌记录
			for idx := range gs.HuInfoList {
				info := &gs.HuInfoList[idx]
				if !info.IsHuPai {
					rs.NumDianPao++
					continue
				}
				util.AddTileToSeat(gs, info.Tile)
				isGangHu := info.ActionType == int32(clientpb.RoundActionType_ROUND_ACTION_GANG_HUA) ||
					info.ActionType == int32(clientpb.RoundActionType_ROUND_ACTION_DIAN_GANG_HUA) ||
					info.ActionType == int32(clientpb.RoundActionType_ROUND_ACTION_GANG_PAO_HU)
				isQiangGang := info.ActionType == int32(clientpb.RoundActionType_ROUND_ACTION_QIANG_GANG_HU)

				eval := util.EvaluateHuPatternAndFan(
					gs, room.Conf, clientpb.HuPattern(info.Pattern), info.Fan,
					info.IsZimo, info.IsHaiDiHu, info.IsTianHu, info.IsDiHu, isGangHu, isQiangGang,
				)
				util.RemoveTileFromSeat(gs, info.Tile)

				info.Pattern = int32(eval.Pattern)
				info.Fan = eval.CappedFan
				info.NumOfGen = eval.NumOfGen

				extraBase := int32(0)
				if info.IsZimo && room.Conf.ZimoRule == define.ZimoRuleAddBase {
					extraBase = baseScore
				}
				unitScore := util.ComputeFanScore(baseScore, room.Conf.MaxFan, eval.CappedFan) + extraBase

				if info.ActionType == int32(clientpb.RoundActionType_ROUND_ACTION_CHA_DA_JIAO) {
					for targetIdx := int32(0); targetIdx < 4; targetIdx++ {
						if !isSeatTingedOrHued(game.Seats[targetIdx]) {
							game.Seats[targetIdx].RoundScore -= unitScore
							gs.RoundScore += unitScore
							if targetIdx != i {
								room.Seats[targetIdx].NumChaJiao++
							}
						}
					}
				} else if info.IsZimo {
					for targetIdx := int32(0); targetIdx < 4; targetIdx++ {
						if targetIdx != i {
							game.Seats[targetIdx].RoundScore -= unitScore
							gs.RoundScore += unitScore
						}
					}
					rs.NumZiMo++
				} else if info.TargetSeat >= 0 && info.TargetSeat < 4 {
					gs.RoundScore += unitScore
					game.Seats[info.TargetSeat].RoundScore -= unitScore
					rs.NumJiePao++
				}
			}
			gs.RoundScore += additionalScore
		} else {
			for _, ac := range gs.Actions {
				if ac.ActionType == clientpb.RoundActionType_ROUND_ACTION_AN_GANG ||
					ac.ActionType == clientpb.RoundActionType_ROUND_ACTION_WAN_GANG ||
					ac.ActionType == clientpb.RoundActionType_ROUND_ACTION_DIAN_GANG {
					if needCha {
						ac.StateNop = true
					} else if !ac.StateNop {
						unitScore := ac.Score * baseScore
						gs.RoundScore += int32(len(ac.Targets)) * unitScore
						for _, targetIdx := range ac.Targets {
							game.Seats[targetIdx].RoundScore -= unitScore
						}
					}
				}
			}
		}
	}
}

/*
功能: isSeatTingedOrHued 判断座位是否已胡牌或已下叫听牌
*/
func isSeatTingedOrHued(seat *model.RoundSeatModel) bool {
	if seat == nil {
		return false
	}
	return seat.Hued || len(seat.TingMap) > 0
}

/*
功能: needChaDaJiao 判断流局时是否需要触发查大叫（存在未胡未叫玩家且同时存在已叫玩家）
*/
func needChaDaJiao(game *model.RoundGameModel) bool {
	unHuedCount := 0
	unTingedCount := 0
	for i := 0; i < 4; i++ {
		if !game.Seats[i].Hued {
			unHuedCount++
		}
		if !isSeatTingedOrHued(game.Seats[i]) {
			unTingedCount++
		}
	}
	return unHuedCount >= 2 && unTingedCount > 0 && unTingedCount < 4
}

/*
功能: applyChaDaJiaoXzdd 血战到底流局查大叫：为已听未胡玩家挂入查大叫收分动作（向所有未听牌玩家收最大可胡番）
*/
func applyChaDaJiaoXzdd(game *model.RoundGameModel, conf mahjong.RoomConf) {
	unTinged := make([]int32, 0, 3)
	for i := int32(0); i < 4; i++ {
		if !isSeatTingedOrHued(game.Seats[i]) {
			unTinged = append(unTinged, i)
		}
	}
	if len(unTinged) == 0 {
		return
	}
	for i := int32(0); i < 4; i++ {
		gs := game.Seats[i]
		if gs.Hued || len(gs.TingMap) == 0 {
			continue
		}
		bestTile, bestEval := util.FindMaxFanTing(gs, conf)
		if bestTile >= 0 {
			gs.Pattern = bestEval.Pattern
			gs.Fan = bestEval.Fan
			gs.Actions = append(gs.Actions, &model.RoundActionModel{
				ActionType: clientpb.RoundActionType_ROUND_ACTION_CHA_DA_JIAO,
				Targets:    append([]int32(nil), unTinged...),
			})
		}
	}
}

/*
功能: applyChaDaJiaoXlch 血流成河牌墙摸空查大叫：为已听未胡玩家追加查大叫胡牌记录
*/
func applyChaDaJiaoXlch(game *model.RoundGameModel, conf mahjong.RoomConf) {
	for i := int32(0); i < 4; i++ {
		gs := game.Seats[i]
		if gs.Hued || len(gs.TingMap) == 0 {
			continue
		}
		bestTile, bestEval := util.FindMaxFanTing(gs, conf)
		if bestTile >= 0 {
			gs.HuInfoList = append(gs.HuInfoList, mahjong.HuDetailRecord{
				Tile:       bestTile,
				IsHuPai:    true,
				IsZimo:     false,
				TargetSeat: define.MahjongSeatNone,
				Pattern:    int32(bestEval.Pattern),
				ActionType: int32(clientpb.RoundActionType_ROUND_ACTION_CHA_DA_JIAO),
				Fan:        bestEval.CappedFan,
				NumOfGen:   bestEval.NumOfGen,
			})
		}
	}
}

/*
功能: archiveRoomGameRecords 大局结束时将该房间全部小局战绩标记为已归档
*/
func archiveRoomGameRecords(roomUUID string) {
	if mongo.Db.DbGameRecord == nil {
		return
	}
	schema := mongo.Schema[db.DbGameRecord]()
	records, err := mongo.Db.DbGameRecord.FindMany(mongo.Eq(schema, &schema.RoomUUID, roomUUID), mongo.Sort[db.DbGameRecord]{}, 64)
	if err != nil {
		return
	}
	for _, rec := range records {
		if !rec.Archived {
			rec.Archived = true
			_ = mongo.Db.DbGameRecord.Replace(rec.RecordID, rec)
		}
	}
}
