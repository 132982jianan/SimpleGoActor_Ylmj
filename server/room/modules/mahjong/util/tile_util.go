package util

import (
	"math/rand/v2"
	"sort"

	"simplegoactor/server/common/define"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/room/modules/mahjong/model"
)

/*
功能: IsValidTile 校验牌 ID 是否处于四川麻将合法范围（0 ~ 26）
*/
func IsValidTile(tile int32) bool {
	return tile >= 0 && tile < define.MahjongTileTypeNum
}

/*
功能: TileSuit 返回牌 ID 对应的花色枚举（0~8 筒、9~17 条、18~26 万）
*/
func TileSuit(tile int32) clientpb.TileSuit {
	if tile >= 0 && tile < 9 {
		return clientpb.TileSuit_TILE_SUIT_DOT
	}
	if tile >= 9 && tile < 18 {
		return clientpb.TileSuit_TILE_SUIT_BAMBOO
	}
	if tile >= 18 && tile < 27 {
		return clientpb.TileSuit_TILE_SUIT_CHARACTER
	}
	return clientpb.TileSuit_TILE_SUIT_UNSET
}

/*
功能: IsValidDingQueSuit 校验定缺花色是否为筒/条/万之一
*/
func IsValidDingQueSuit(suit clientpb.TileSuit) bool {
	return suit == clientpb.TileSuit_TILE_SUIT_DOT ||
		suit == clientpb.TileSuit_TILE_SUIT_BAMBOO ||
		suit == clientpb.TileSuit_TILE_SUIT_CHARACTER
}

/*
功能: TileRank 返回牌面点数（1 ~ 9）
*/
func TileRank(tile int32) int32 {
	if !IsValidTile(tile) {
		return 0
	}
	return (tile % 9) + 1
}

/*
功能: BuildAndShuffleDeck 构造 108 张纯筒条万牌墙并执行 Fisher-Yates 等概率洗牌
*/
func BuildAndShuffleDeck() []int32 {
	deck := make([]int32, define.MahjongTotalTiles)
	idx := 0
	for tile := int32(0); tile < define.MahjongTileTypeNum; tile++ {
		for copyIdx := 0; copyIdx < define.MahjongCopiesPerTile; copyIdx++ {
			deck[idx] = tile
			idx++
		}
	}
	for i := len(deck) - 1; i > 0; i-- {
		j := rand.IntN(i + 1)
		deck[i], deck[j] = deck[j], deck[i]
	}
	return deck
}

/*
功能: AddTileToSeat 将一张牌加入座位手牌并同步递增 CountMap
*/
func AddTileToSeat(seat *model.RoundSeatModel, tile int32) {
	if seat == nil || !IsValidTile(tile) {
		return
	}
	seat.Holds = append(seat.Holds, tile)
	seat.CountMap[tile]++
}

/*
功能: RemoveTileFromSeat 从座位手牌中移除指定牌一次并同步递减 CountMap
*/
func RemoveTileFromSeat(seat *model.RoundSeatModel, tile int32) bool {
	if seat == nil || !IsValidTile(tile) || seat.CountMap[tile] <= 0 {
		return false
	}
	for idx, held := range seat.Holds {
		if held == tile {
			seat.Holds = append(seat.Holds[:idx], seat.Holds[idx+1:]...)
			seat.CountMap[tile]--
			return true
		}
	}
	return false
}

/*
功能: HasSuitInHolds 检查手牌中是否仍持有指定花色的牌
*/
func HasSuitInHolds(holds []int32, suit clientpb.TileSuit) bool {
	if !IsValidDingQueSuit(suit) {
		return false
	}
	for _, tile := range holds {
		if TileSuit(tile) == suit {
			return true
		}
	}
	return false
}

/*
功能: SuggestDingQueSuit 统计三种花色张数并推荐张数最少的花色作为定缺建议
*/
func SuggestDingQueSuit(holds []int32) clientpb.TileSuit {
	counts := [4]int{}
	for _, tile := range holds {
		suit := TileSuit(tile)
		if IsValidDingQueSuit(suit) {
			counts[suit]++
		}
	}
	bestSuit := clientpb.TileSuit_TILE_SUIT_DOT
	bestCount := counts[bestSuit]
	for _, candidate := range []clientpb.TileSuit{clientpb.TileSuit_TILE_SUIT_BAMBOO, clientpb.TileSuit_TILE_SUIT_CHARACTER} {
		if counts[candidate] < bestCount {
			bestCount = counts[candidate]
			bestSuit = candidate
		}
	}
	return bestSuit
}

/*
功能: SuggestHuanSanZhang 从手牌中挑出张数 >= 3 且最少的花色中的 3 张牌作为换三张推荐（优先挑孤张）
*/
func SuggestHuanSanZhang(holds []int32) []int32 {
	bySuit := map[clientpb.TileSuit][]int32{
		clientpb.TileSuit_TILE_SUIT_DOT:       {},
		clientpb.TileSuit_TILE_SUIT_BAMBOO:    {},
		clientpb.TileSuit_TILE_SUIT_CHARACTER: {},
	}
	for _, tile := range holds {
		suit := TileSuit(tile)
		if IsValidDingQueSuit(suit) {
			bySuit[suit] = append(bySuit[suit], tile)
		}
	}
	var chosenSuit clientpb.TileSuit
	minLen := 99
	for _, suit := range []clientpb.TileSuit{
		clientpb.TileSuit_TILE_SUIT_DOT,
		clientpb.TileSuit_TILE_SUIT_BAMBOO,
		clientpb.TileSuit_TILE_SUIT_CHARACTER,
	} {
		list := bySuit[suit]
		if len(list) >= 3 && len(list) < minLen {
			minLen = len(list)
			chosenSuit = suit
		}
	}
	if chosenSuit == clientpb.TileSuit_TILE_SUIT_UNSET {
		return nil
	}
	candidates := append([]int32(nil), bySuit[chosenSuit]...)
	sort.Slice(candidates, func(i, j int) bool { return candidates[i] < candidates[j] })
	return candidates[:3]
}

/*
功能: CopySortedTiles 复制并升序排序牌列表
*/
func CopySortedTiles(tiles []int32) []int32 {
	copied := make([]int32, len(tiles))
	copy(copied, tiles)
	sort.Slice(copied, func(i, j int) bool { return copied[i] < copied[j] })
	return copied
}
