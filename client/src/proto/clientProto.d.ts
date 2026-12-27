import * as $protobuf from "protobufjs";
import Long = require("long");
/** Namespace simplegoactor. */
export namespace simplegoactor {

    /** Namespace client. */
    namespace client {

        /** MsgId enum. */
        enum MsgId {
            MSG_ID_NONE = 0,
            HEART_REQ = 101,
            HEART_RESP = 102,
            PLAYER_LOGIN_REQ = 103,
            PLAYER_LOGIN_RESP = 104,
            CREATE_ROLE_REQ = 105,
            CREATE_ROLE_RESP = 106,
            PLAYER_INFO_PUSH = 130,
            ACCOUNT_KICKED_PUSH = 132,
            CLOCK_SYNC_PUSH = 134,
            GET_PLAYER_STATUS_REQ = 201,
            GET_PLAYER_STATUS_RESP = 202,
            CREATE_ROOM_REQ = 203,
            CREATE_ROOM_RESP = 204,
            ENTER_ROOM_REQ = 205,
            ENTER_ROOM_RESP = 206,
            RECONNECT_ROOM_REQ = 207,
            RECONNECT_ROOM_RESP = 208,
            GET_HISTORY_LIST_REQ = 209,
            GET_HISTORY_LIST_RESP = 210,
            GET_ROOM_GAMES_REQ = 211,
            GET_ROOM_GAMES_RESP = 212,
            GET_GAME_REPLAY_REQ = 213,
            GET_GAME_REPLAY_RESP = 214,
            PLAYER_CURRENCY_PUSH = 280,
            ROOM_READY_REQ = 301,
            ROOM_READY_RESP = 302,
            ROOM_HUAN_PAI_REQ = 303,
            ROOM_HUAN_PAI_RESP = 304,
            ROOM_DING_QUE_REQ = 305,
            ROOM_DING_QUE_RESP = 306,
            ROOM_CHU_PAI_REQ = 307,
            ROOM_CHU_PAI_RESP = 308,
            ROOM_PENG_REQ = 309,
            ROOM_PENG_RESP = 310,
            ROOM_GANG_REQ = 311,
            ROOM_GANG_RESP = 312,
            ROOM_HU_REQ = 313,
            ROOM_HU_RESP = 314,
            ROOM_GUO_REQ = 315,
            ROOM_GUO_RESP = 316,
            ROOM_LEAVE_REQ = 317,
            ROOM_LEAVE_RESP = 318,
            ROOM_DISMISS_REQ = 319,
            ROOM_DISMISS_RESP = 320,
            ROOM_DISSOLVE_START_REQ = 321,
            ROOM_DISSOLVE_START_RESP = 322,
            ROOM_DISSOLVE_VOTE_REQ = 323,
            ROOM_DISSOLVE_VOTE_RESP = 324,
            ROOM_ADD_BOT_REQ = 325,
            ROOM_ADD_BOT_RESP = 326,
            ROOM_REMOVE_BOT_REQ = 327,
            ROOM_REMOVE_BOT_RESP = 328,
            ROOM_SEAT_JOINED_PUSH = 350,
            ROOM_SEAT_LEFT_PUSH = 352,
            ROOM_SEAT_STATE_PUSH = 354,
            ROOM_SEAT_READY_PUSH = 356,
            ROOM_DISMISSED_PUSH = 358,
            ROOM_GAME_NUM_PUSH = 360,
            ROOM_GAME_BEGIN_PUSH = 362,
            ROOM_HOLDS_PUSH = 364,
            ROOM_HUAN_PAI_START_PUSH = 366,
            ROOM_HUAN_PAI_NOTIFY_PUSH = 368,
            ROOM_HUAN_PAI_OVER_PUSH = 370,
            ROOM_DING_QUE_START_PUSH = 372,
            ROOM_DING_QUE_NOTIFY_PUSH = 374,
            ROOM_DING_QUE_FINISH_PUSH = 376,
            ROOM_PLAYING_PUSH = 378,
            ROOM_MJ_COUNT_PUSH = 380,
            ROOM_TURN_PUSH = 382,
            ROOM_MO_PAI_PUSH = 384,
            ROOM_CHU_PAI_NOTIFY_PUSH = 386,
            ROOM_ACTION_PUSH = 388,
            ROOM_PENG_NOTIFY_PUSH = 390,
            ROOM_HAN_GANG_NOTIFY_PUSH = 392,
            ROOM_GANG_NOTIFY_PUSH = 394,
            ROOM_HU_PUSH = 396,
            ROOM_GUO_NOTIFY_PUSH = 398,
            ROOM_GUO_RESULT_PUSH = 400,
            ROOM_GUO_HU_PUSH = 402,
            ROOM_ROUND_OVER_PUSH = 404,
            ROOM_GAME_SYNC_PUSH = 406,
            ROOM_DISSOLVE_NOTICE_PUSH = 408,
            ROOM_DISSOLVE_CANCEL_PUSH = 410,
            ROOM_CHAT_REQ = 451,
            ROOM_CHAT_RESP = 452,
            ROOM_QUICK_CHAT_REQ = 453,
            ROOM_QUICK_CHAT_RESP = 454,
            ROOM_EMOJI_REQ = 455,
            ROOM_EMOJI_RESP = 456,
            ROOM_VOICE_REQ = 457,
            ROOM_VOICE_RESP = 458,
            ROOM_CHAT_PUSH = 480,
            ROOM_QUICK_CHAT_PUSH = 482,
            ROOM_EMOJI_PUSH = 484,
            ROOM_VOICE_PUSH = 486
        }

        /** ErrorCode enum. */
        enum ErrorCode {
            ERROR_CODE_OK = 0,
            ERROR_CODE_UNKNOWN = 1,
            ERROR_CODE_INVALID_PARAM = 2,
            ERROR_CODE_NOT_LOGGED_IN = 3,
            ERROR_CODE_SERVICE_UNAVAILABLE = 4,
            ERROR_CODE_CONFIG_NOT_FOUND = 5,
            LOGIN_INVALID_ACCOUNT = 101,
            LOGIN_TOKEN_INVALID = 102,
            LOGIN_ACCOUNT_BLOCKED = 103,
            LOGIN_ALREADY_ONLINE = 104,
            LOGIN_NEED_CREATE_ROLE = 105,
            ROLE_ALREADY_EXISTS = 106,
            ROLE_NICKNAME_INVALID = 107,
            LOBBY_GEMS_NOT_ENOUGH = 201,
            LOBBY_ALREADY_IN_ROOM = 202,
            LOBBY_NOT_IN_ROOM = 203,
            LOBBY_ROOM_NOT_FOUND = 204,
            LOBBY_ROOM_FULL = 205,
            LOBBY_ROOM_CONF_INVALID = 206,
            LOBBY_HISTORY_NOT_FOUND = 207,
            ROOM_GAME_ALREADY_BEGAN = 301,
            ROOM_GAME_NOT_BEGAN = 302,
            ROOM_NOT_CREATOR = 303,
            ROOM_CREATOR_MUST_DISMISS = 304,
            ROOM_STATE_INVALID = 305,
            ROOM_NOT_YOUR_TURN = 306,
            ROOM_INVALID_TILE = 307,
            ROOM_HUAN_PAI_INVALID = 308,
            ROOM_DING_QUE_INVALID = 309,
            ROOM_MUST_DISCARD_QUE_FIRST = 310,
            ROOM_ACTION_NOT_AVAILABLE = 311,
            ROOM_DISSOLVE_ALREADY_ACTIVE = 312,
            ROOM_DISSOLVE_NOT_ACTIVE = 313,
            ROOM_BOT_DISABLED = 314,
            ROOM_BOT_NOT_FOUND = 315,
            CHAT_CONTENT_INVALID = 401,
            CHAT_QUICK_ID_INVALID = 402,
            CHAT_EMOJI_ID_INVALID = 403,
            CHAT_VOICE_INVALID = 404
        }

        /** Properties of a ClientMsg. */
        interface IClientMsg {

            /** ClientMsg msgId */
            msgId?: (number|null);

            /** ClientMsg seq */
            seq?: (number|null);

            /** ClientMsg body */
            body?: (Uint8Array|null);
        }

        /** Represents a ClientMsg. */
        class ClientMsg implements IClientMsg {

            /**
             * Constructs a new ClientMsg.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IClientMsg);

            /** ClientMsg msgId. */
            public msgId: number;

            /** ClientMsg seq. */
            public seq: number;

            /** ClientMsg body. */
            public body: Uint8Array;

            /**
             * Creates a new ClientMsg instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ClientMsg instance
             */
            public static create(properties?: simplegoactor.client.IClientMsg): simplegoactor.client.ClientMsg;

            /**
             * Encodes the specified ClientMsg message. Does not implicitly {@link simplegoactor.client.ClientMsg.verify|verify} messages.
             * @param message ClientMsg message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IClientMsg, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ClientMsg message, length delimited. Does not implicitly {@link simplegoactor.client.ClientMsg.verify|verify} messages.
             * @param message ClientMsg message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IClientMsg, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ClientMsg message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ClientMsg
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.ClientMsg;

            /**
             * Decodes a ClientMsg message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ClientMsg
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.ClientMsg;

            /**
             * Verifies a ClientMsg message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ClientMsg message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ClientMsg
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.ClientMsg;

            /**
             * Creates a plain object from a ClientMsg message. Also converts values to other types if specified.
             * @param message ClientMsg
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.ClientMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ClientMsg to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ClientMsg
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** LoginType enum. */
        enum LoginType {
            LOGIN_TYPE_NONE = 0,
            LOGIN_TYPE_DEBUG = 1,
            LOGIN_TYPE_WX = 2
        }

        /** GameType enum. */
        enum GameType {
            GAME_TYPE_NONE = 0,
            GAME_TYPE_XZDD = 1,
            GAME_TYPE_XLCH = 2
        }

        /** TileSuit enum. */
        enum TileSuit {
            TILE_SUIT_UNSET = 0,
            TILE_SUIT_DOT = 1,
            TILE_SUIT_BAMBOO = 2,
            TILE_SUIT_CHARACTER = 3
        }

        /** HuanPaiMethod enum. */
        enum HuanPaiMethod {
            HUAN_PAI_NONE = 0,
            HUAN_PAI_OPPOSITE = 1,
            HUAN_PAI_NEXT = 2,
            HUAN_PAI_PREV = 3
        }

        /** GangType enum. */
        enum GangType {
            GANG_TYPE_NONE = 0,
            GANG_TYPE_AN_GANG = 1,
            GANG_TYPE_DIAN_GANG = 2,
            GANG_TYPE_WAN_GANG = 3
        }

        /** HuPattern enum. */
        enum HuPattern {
            HU_PATTERN_NONE = 0,
            HU_PATTERN_NORMAL = 1,
            HU_PATTERN_DUIDUI = 2,
            HU_PATTERN_SEVEN_PAIRS = 3,
            HU_PATTERN_LONG_7PAIRS = 4,
            HU_PATTERN_JIANG_DUI = 5,
            HU_PATTERN_JIANG_7PAIRS = 6
        }

        /** RoundActionType enum. */
        enum RoundActionType {
            ROUND_ACTION_NONE = 0,
            ROUND_ACTION_AN_GANG = 1,
            ROUND_ACTION_DIAN_GANG = 2,
            ROUND_ACTION_WAN_GANG = 3,
            ROUND_ACTION_FANG_GANG = 4,
            ROUND_ACTION_BEI_GANG = 5,
            ROUND_ACTION_ZHUAN_YU = 6,
            ROUND_ACTION_ZI_MO = 7,
            ROUND_ACTION_JIE_PAO = 8,
            ROUND_ACTION_DIAN_PAO = 9,
            ROUND_ACTION_GANG_HUA = 10,
            ROUND_ACTION_DIAN_GANG_HUA = 11,
            ROUND_ACTION_GANG_PAO_HU = 12,
            ROUND_ACTION_QIANG_GANG_HU = 13,
            ROUND_ACTION_BEI_QIANG_GANG = 14,
            ROUND_ACTION_CHA_DA_JIAO = 15
        }

        /** RoomPhase enum. */
        enum RoomPhase {
            ROOM_PHASE_IDLE = 0,
            ROOM_PHASE_HUAN_PAI = 1,
            ROOM_PHASE_DING_QUE = 2,
            ROOM_PHASE_PLAYING = 3,
            ROOM_PHASE_ROUND_END = 4
        }

        /** ReplayActionType enum. */
        enum ReplayActionType {
            REPLAY_ACTION_NONE = 0,
            REPLAY_ACTION_CHU_PAI = 1,
            REPLAY_ACTION_MO_PAI = 2,
            REPLAY_ACTION_PENG = 3,
            REPLAY_ACTION_GANG = 4,
            REPLAY_ACTION_HU = 5,
            REPLAY_ACTION_ZI_MO = 6
        }

        /** Properties of a PlayerBrief. */
        interface IPlayerBrief {

            /** PlayerBrief playerId */
            playerId?: (number|Long|null);

            /** PlayerBrief loginType */
            loginType?: (simplegoactor.client.LoginType|null);

            /** PlayerBrief loginName */
            loginName?: (string|null);

            /** PlayerBrief nickname */
            nickname?: (string|null);

            /** PlayerBrief sex */
            sex?: (number|null);

            /** PlayerBrief headImgUrl */
            headImgUrl?: (string|null);

            /** PlayerBrief level */
            level?: (number|null);

            /** PlayerBrief exp */
            exp?: (number|Long|null);

            /** PlayerBrief coins */
            coins?: (number|Long|null);

            /** PlayerBrief gems */
            gems?: (number|Long|null);

            /** PlayerBrief clientIp */
            clientIp?: (string|null);
        }

        /** Represents a PlayerBrief. */
        class PlayerBrief implements IPlayerBrief {

            /**
             * Constructs a new PlayerBrief.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IPlayerBrief);

            /** PlayerBrief playerId. */
            public playerId: (number|Long);

            /** PlayerBrief loginType. */
            public loginType: simplegoactor.client.LoginType;

            /** PlayerBrief loginName. */
            public loginName: string;

            /** PlayerBrief nickname. */
            public nickname: string;

            /** PlayerBrief sex. */
            public sex: number;

            /** PlayerBrief headImgUrl. */
            public headImgUrl: string;

            /** PlayerBrief level. */
            public level: number;

            /** PlayerBrief exp. */
            public exp: (number|Long);

            /** PlayerBrief coins. */
            public coins: (number|Long);

            /** PlayerBrief gems. */
            public gems: (number|Long);

            /** PlayerBrief clientIp. */
            public clientIp: string;

            /**
             * Creates a new PlayerBrief instance using the specified properties.
             * @param [properties] Properties to set
             * @returns PlayerBrief instance
             */
            public static create(properties?: simplegoactor.client.IPlayerBrief): simplegoactor.client.PlayerBrief;

            /**
             * Encodes the specified PlayerBrief message. Does not implicitly {@link simplegoactor.client.PlayerBrief.verify|verify} messages.
             * @param message PlayerBrief message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IPlayerBrief, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified PlayerBrief message, length delimited. Does not implicitly {@link simplegoactor.client.PlayerBrief.verify|verify} messages.
             * @param message PlayerBrief message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IPlayerBrief, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a PlayerBrief message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns PlayerBrief
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.PlayerBrief;

            /**
             * Decodes a PlayerBrief message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns PlayerBrief
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.PlayerBrief;

            /**
             * Verifies a PlayerBrief message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a PlayerBrief message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns PlayerBrief
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.PlayerBrief;

            /**
             * Creates a plain object from a PlayerBrief message. Also converts values to other types if specified.
             * @param message PlayerBrief
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.PlayerBrief, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this PlayerBrief to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for PlayerBrief
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomConf. */
        interface IRoomConf {

            /** RoomConf gameType */
            gameType?: (simplegoactor.client.GameType|null);

            /** RoomConf baseScoreIndex */
            baseScoreIndex?: (number|null);

            /** RoomConf baseScore */
            baseScore?: (number|null);

            /** RoomConf zimoRule */
            zimoRule?: (number|null);

            /** RoomConf dianGangHuaRule */
            dianGangHuaRule?: (number|null);

            /** RoomConf huanSanZhang */
            huanSanZhang?: (boolean|null);

            /** RoomConf jiangDui */
            jiangDui?: (boolean|null);

            /** RoomConf menQing */
            menQing?: (boolean|null);

            /** RoomConf tianDiHu */
            tianDiHu?: (boolean|null);

            /** RoomConf maxFanIndex */
            maxFanIndex?: (number|null);

            /** RoomConf maxFan */
            maxFan?: (number|null);

            /** RoomConf maxGamesIndex */
            maxGamesIndex?: (number|null);

            /** RoomConf maxGames */
            maxGames?: (number|null);

            /** RoomConf creatorId */
            creatorId?: (number|Long|null);
        }

        /** Represents a RoomConf. */
        class RoomConf implements IRoomConf {

            /**
             * Constructs a new RoomConf.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomConf);

            /** RoomConf gameType. */
            public gameType: simplegoactor.client.GameType;

            /** RoomConf baseScoreIndex. */
            public baseScoreIndex: number;

            /** RoomConf baseScore. */
            public baseScore: number;

            /** RoomConf zimoRule. */
            public zimoRule: number;

            /** RoomConf dianGangHuaRule. */
            public dianGangHuaRule: number;

            /** RoomConf huanSanZhang. */
            public huanSanZhang: boolean;

            /** RoomConf jiangDui. */
            public jiangDui: boolean;

            /** RoomConf menQing. */
            public menQing: boolean;

            /** RoomConf tianDiHu. */
            public tianDiHu: boolean;

            /** RoomConf maxFanIndex. */
            public maxFanIndex: number;

            /** RoomConf maxFan. */
            public maxFan: number;

            /** RoomConf maxGamesIndex. */
            public maxGamesIndex: number;

            /** RoomConf maxGames. */
            public maxGames: number;

            /** RoomConf creatorId. */
            public creatorId: (number|Long);

            /**
             * Creates a new RoomConf instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomConf instance
             */
            public static create(properties?: simplegoactor.client.IRoomConf): simplegoactor.client.RoomConf;

            /**
             * Encodes the specified RoomConf message. Does not implicitly {@link simplegoactor.client.RoomConf.verify|verify} messages.
             * @param message RoomConf message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomConf, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomConf message, length delimited. Does not implicitly {@link simplegoactor.client.RoomConf.verify|verify} messages.
             * @param message RoomConf message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomConf, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomConf message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomConf
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomConf;

            /**
             * Decodes a RoomConf message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomConf
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomConf;

            /**
             * Verifies a RoomConf message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomConf message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomConf
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomConf;

            /**
             * Creates a plain object from a RoomConf message. Also converts values to other types if specified.
             * @param message RoomConf
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomConf, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomConf to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomConf
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomSeatInfo. */
        interface IRoomSeatInfo {

            /** RoomSeatInfo seatIndex */
            seatIndex?: (number|null);

            /** RoomSeatInfo playerId */
            playerId?: (number|Long|null);

            /** RoomSeatInfo nickname */
            nickname?: (string|null);

            /** RoomSeatInfo sex */
            sex?: (number|null);

            /** RoomSeatInfo headImgUrl */
            headImgUrl?: (string|null);

            /** RoomSeatInfo clientIp */
            clientIp?: (string|null);

            /** RoomSeatInfo score */
            score?: (number|null);

            /** RoomSeatInfo online */
            online?: (boolean|null);

            /** RoomSeatInfo ready */
            ready?: (boolean|null);

            /** RoomSeatInfo isBot */
            isBot?: (boolean|null);
        }

        /** Represents a RoomSeatInfo. */
        class RoomSeatInfo implements IRoomSeatInfo {

            /**
             * Constructs a new RoomSeatInfo.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomSeatInfo);

            /** RoomSeatInfo seatIndex. */
            public seatIndex: number;

            /** RoomSeatInfo playerId. */
            public playerId: (number|Long);

            /** RoomSeatInfo nickname. */
            public nickname: string;

            /** RoomSeatInfo sex. */
            public sex: number;

            /** RoomSeatInfo headImgUrl. */
            public headImgUrl: string;

            /** RoomSeatInfo clientIp. */
            public clientIp: string;

            /** RoomSeatInfo score. */
            public score: number;

            /** RoomSeatInfo online. */
            public online: boolean;

            /** RoomSeatInfo ready. */
            public ready: boolean;

            /** RoomSeatInfo isBot. */
            public isBot: boolean;

            /**
             * Creates a new RoomSeatInfo instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomSeatInfo instance
             */
            public static create(properties?: simplegoactor.client.IRoomSeatInfo): simplegoactor.client.RoomSeatInfo;

            /**
             * Encodes the specified RoomSeatInfo message. Does not implicitly {@link simplegoactor.client.RoomSeatInfo.verify|verify} messages.
             * @param message RoomSeatInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomSeatInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomSeatInfo message, length delimited. Does not implicitly {@link simplegoactor.client.RoomSeatInfo.verify|verify} messages.
             * @param message RoomSeatInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomSeatInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomSeatInfo message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomSeatInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomSeatInfo;

            /**
             * Decodes a RoomSeatInfo message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomSeatInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomSeatInfo;

            /**
             * Verifies a RoomSeatInfo message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomSeatInfo message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomSeatInfo
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomSeatInfo;

            /**
             * Creates a plain object from a RoomSeatInfo message. Also converts values to other types if specified.
             * @param message RoomSeatInfo
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomSeatInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomSeatInfo to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomSeatInfo
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomSnapshot. */
        interface IRoomSnapshot {

            /** RoomSnapshot roomId */
            roomId?: (string|null);

            /** RoomSnapshot roomUuid */
            roomUuid?: (string|null);

            /** RoomSnapshot conf */
            conf?: (simplegoactor.client.IRoomConf|null);

            /** RoomSnapshot numOfGames */
            numOfGames?: (number|null);

            /** RoomSnapshot seats */
            seats?: (simplegoactor.client.IRoomSeatInfo[]|null);
        }

        /** Represents a RoomSnapshot. */
        class RoomSnapshot implements IRoomSnapshot {

            /**
             * Constructs a new RoomSnapshot.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomSnapshot);

            /** RoomSnapshot roomId. */
            public roomId: string;

            /** RoomSnapshot roomUuid. */
            public roomUuid: string;

            /** RoomSnapshot conf. */
            public conf?: (simplegoactor.client.IRoomConf|null);

            /** RoomSnapshot numOfGames. */
            public numOfGames: number;

            /** RoomSnapshot seats. */
            public seats: simplegoactor.client.IRoomSeatInfo[];

            /**
             * Creates a new RoomSnapshot instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomSnapshot instance
             */
            public static create(properties?: simplegoactor.client.IRoomSnapshot): simplegoactor.client.RoomSnapshot;

            /**
             * Encodes the specified RoomSnapshot message. Does not implicitly {@link simplegoactor.client.RoomSnapshot.verify|verify} messages.
             * @param message RoomSnapshot message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomSnapshot, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomSnapshot message, length delimited. Does not implicitly {@link simplegoactor.client.RoomSnapshot.verify|verify} messages.
             * @param message RoomSnapshot message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomSnapshot, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomSnapshot message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomSnapshot
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomSnapshot;

            /**
             * Decodes a RoomSnapshot message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomSnapshot
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomSnapshot;

            /**
             * Verifies a RoomSnapshot message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomSnapshot message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomSnapshot
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomSnapshot;

            /**
             * Creates a plain object from a RoomSnapshot message. Also converts values to other types if specified.
             * @param message RoomSnapshot
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomSnapshot, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomSnapshot to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomSnapshot
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a HeartReq. */
        interface IHeartReq {

            /** HeartReq clientTime */
            clientTime?: (number|Long|null);
        }

        /** Represents a HeartReq. */
        class HeartReq implements IHeartReq {

            /**
             * Constructs a new HeartReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IHeartReq);

            /** HeartReq clientTime. */
            public clientTime: (number|Long);

            /**
             * Creates a new HeartReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns HeartReq instance
             */
            public static create(properties?: simplegoactor.client.IHeartReq): simplegoactor.client.HeartReq;

            /**
             * Encodes the specified HeartReq message. Does not implicitly {@link simplegoactor.client.HeartReq.verify|verify} messages.
             * @param message HeartReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IHeartReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified HeartReq message, length delimited. Does not implicitly {@link simplegoactor.client.HeartReq.verify|verify} messages.
             * @param message HeartReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IHeartReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a HeartReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns HeartReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.HeartReq;

            /**
             * Decodes a HeartReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns HeartReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.HeartReq;

            /**
             * Verifies a HeartReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a HeartReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns HeartReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.HeartReq;

            /**
             * Creates a plain object from a HeartReq message. Also converts values to other types if specified.
             * @param message HeartReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.HeartReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this HeartReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for HeartReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a HeartResp. */
        interface IHeartResp {

            /** HeartResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** HeartResp serverTime */
            serverTime?: (number|Long|null);
        }

        /** Represents a HeartResp. */
        class HeartResp implements IHeartResp {

            /**
             * Constructs a new HeartResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IHeartResp);

            /** HeartResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** HeartResp serverTime. */
            public serverTime: (number|Long);

            /**
             * Creates a new HeartResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns HeartResp instance
             */
            public static create(properties?: simplegoactor.client.IHeartResp): simplegoactor.client.HeartResp;

            /**
             * Encodes the specified HeartResp message. Does not implicitly {@link simplegoactor.client.HeartResp.verify|verify} messages.
             * @param message HeartResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IHeartResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified HeartResp message, length delimited. Does not implicitly {@link simplegoactor.client.HeartResp.verify|verify} messages.
             * @param message HeartResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IHeartResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a HeartResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns HeartResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.HeartResp;

            /**
             * Decodes a HeartResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns HeartResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.HeartResp;

            /**
             * Verifies a HeartResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a HeartResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns HeartResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.HeartResp;

            /**
             * Creates a plain object from a HeartResp message. Also converts values to other types if specified.
             * @param message HeartResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.HeartResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this HeartResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for HeartResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a PlayerLoginReq. */
        interface IPlayerLoginReq {

            /** PlayerLoginReq loginType */
            loginType?: (simplegoactor.client.LoginType|null);

            /** PlayerLoginReq loginName */
            loginName?: (string|null);

            /** PlayerLoginReq token */
            token?: (string|null);
        }

        /** Represents a PlayerLoginReq. */
        class PlayerLoginReq implements IPlayerLoginReq {

            /**
             * Constructs a new PlayerLoginReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IPlayerLoginReq);

            /** PlayerLoginReq loginType. */
            public loginType: simplegoactor.client.LoginType;

            /** PlayerLoginReq loginName. */
            public loginName: string;

            /** PlayerLoginReq token. */
            public token: string;

            /**
             * Creates a new PlayerLoginReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns PlayerLoginReq instance
             */
            public static create(properties?: simplegoactor.client.IPlayerLoginReq): simplegoactor.client.PlayerLoginReq;

            /**
             * Encodes the specified PlayerLoginReq message. Does not implicitly {@link simplegoactor.client.PlayerLoginReq.verify|verify} messages.
             * @param message PlayerLoginReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IPlayerLoginReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified PlayerLoginReq message, length delimited. Does not implicitly {@link simplegoactor.client.PlayerLoginReq.verify|verify} messages.
             * @param message PlayerLoginReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IPlayerLoginReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a PlayerLoginReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns PlayerLoginReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.PlayerLoginReq;

            /**
             * Decodes a PlayerLoginReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns PlayerLoginReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.PlayerLoginReq;

            /**
             * Verifies a PlayerLoginReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a PlayerLoginReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns PlayerLoginReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.PlayerLoginReq;

            /**
             * Creates a plain object from a PlayerLoginReq message. Also converts values to other types if specified.
             * @param message PlayerLoginReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.PlayerLoginReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this PlayerLoginReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for PlayerLoginReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a PlayerLoginResp. */
        interface IPlayerLoginResp {

            /** PlayerLoginResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** PlayerLoginResp needCreateRole */
            needCreateRole?: (boolean|null);

            /** PlayerLoginResp brief */
            brief?: (simplegoactor.client.IPlayerBrief|null);

            /** PlayerLoginResp activeRoomId */
            activeRoomId?: (string|null);

            /** PlayerLoginResp serverTimeMs */
            serverTimeMs?: (number|Long|null);
        }

        /** Represents a PlayerLoginResp. */
        class PlayerLoginResp implements IPlayerLoginResp {

            /**
             * Constructs a new PlayerLoginResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IPlayerLoginResp);

            /** PlayerLoginResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** PlayerLoginResp needCreateRole. */
            public needCreateRole: boolean;

            /** PlayerLoginResp brief. */
            public brief?: (simplegoactor.client.IPlayerBrief|null);

            /** PlayerLoginResp activeRoomId. */
            public activeRoomId: string;

            /** PlayerLoginResp serverTimeMs. */
            public serverTimeMs: (number|Long);

            /**
             * Creates a new PlayerLoginResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns PlayerLoginResp instance
             */
            public static create(properties?: simplegoactor.client.IPlayerLoginResp): simplegoactor.client.PlayerLoginResp;

            /**
             * Encodes the specified PlayerLoginResp message. Does not implicitly {@link simplegoactor.client.PlayerLoginResp.verify|verify} messages.
             * @param message PlayerLoginResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IPlayerLoginResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified PlayerLoginResp message, length delimited. Does not implicitly {@link simplegoactor.client.PlayerLoginResp.verify|verify} messages.
             * @param message PlayerLoginResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IPlayerLoginResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a PlayerLoginResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns PlayerLoginResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.PlayerLoginResp;

            /**
             * Decodes a PlayerLoginResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns PlayerLoginResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.PlayerLoginResp;

            /**
             * Verifies a PlayerLoginResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a PlayerLoginResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns PlayerLoginResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.PlayerLoginResp;

            /**
             * Creates a plain object from a PlayerLoginResp message. Also converts values to other types if specified.
             * @param message PlayerLoginResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.PlayerLoginResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this PlayerLoginResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for PlayerLoginResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a CreateRoleReq. */
        interface ICreateRoleReq {

            /** CreateRoleReq nickname */
            nickname?: (string|null);

            /** CreateRoleReq sex */
            sex?: (number|null);
        }

        /** Represents a CreateRoleReq. */
        class CreateRoleReq implements ICreateRoleReq {

            /**
             * Constructs a new CreateRoleReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.ICreateRoleReq);

            /** CreateRoleReq nickname. */
            public nickname: string;

            /** CreateRoleReq sex. */
            public sex: number;

            /**
             * Creates a new CreateRoleReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns CreateRoleReq instance
             */
            public static create(properties?: simplegoactor.client.ICreateRoleReq): simplegoactor.client.CreateRoleReq;

            /**
             * Encodes the specified CreateRoleReq message. Does not implicitly {@link simplegoactor.client.CreateRoleReq.verify|verify} messages.
             * @param message CreateRoleReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.ICreateRoleReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified CreateRoleReq message, length delimited. Does not implicitly {@link simplegoactor.client.CreateRoleReq.verify|verify} messages.
             * @param message CreateRoleReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.ICreateRoleReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a CreateRoleReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns CreateRoleReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.CreateRoleReq;

            /**
             * Decodes a CreateRoleReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns CreateRoleReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.CreateRoleReq;

            /**
             * Verifies a CreateRoleReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a CreateRoleReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns CreateRoleReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.CreateRoleReq;

            /**
             * Creates a plain object from a CreateRoleReq message. Also converts values to other types if specified.
             * @param message CreateRoleReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.CreateRoleReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this CreateRoleReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for CreateRoleReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a CreateRoleResp. */
        interface ICreateRoleResp {

            /** CreateRoleResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** CreateRoleResp brief */
            brief?: (simplegoactor.client.IPlayerBrief|null);
        }

        /** Represents a CreateRoleResp. */
        class CreateRoleResp implements ICreateRoleResp {

            /**
             * Constructs a new CreateRoleResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.ICreateRoleResp);

            /** CreateRoleResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** CreateRoleResp brief. */
            public brief?: (simplegoactor.client.IPlayerBrief|null);

            /**
             * Creates a new CreateRoleResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns CreateRoleResp instance
             */
            public static create(properties?: simplegoactor.client.ICreateRoleResp): simplegoactor.client.CreateRoleResp;

            /**
             * Encodes the specified CreateRoleResp message. Does not implicitly {@link simplegoactor.client.CreateRoleResp.verify|verify} messages.
             * @param message CreateRoleResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.ICreateRoleResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified CreateRoleResp message, length delimited. Does not implicitly {@link simplegoactor.client.CreateRoleResp.verify|verify} messages.
             * @param message CreateRoleResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.ICreateRoleResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a CreateRoleResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns CreateRoleResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.CreateRoleResp;

            /**
             * Decodes a CreateRoleResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns CreateRoleResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.CreateRoleResp;

            /**
             * Verifies a CreateRoleResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a CreateRoleResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns CreateRoleResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.CreateRoleResp;

            /**
             * Creates a plain object from a CreateRoleResp message. Also converts values to other types if specified.
             * @param message CreateRoleResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.CreateRoleResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this CreateRoleResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for CreateRoleResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a PlayerInfoPush. */
        interface IPlayerInfoPush {

            /** PlayerInfoPush brief */
            brief?: (simplegoactor.client.IPlayerBrief|null);

            /** PlayerInfoPush serverTimeMs */
            serverTimeMs?: (number|Long|null);
        }

        /** Represents a PlayerInfoPush. */
        class PlayerInfoPush implements IPlayerInfoPush {

            /**
             * Constructs a new PlayerInfoPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IPlayerInfoPush);

            /** PlayerInfoPush brief. */
            public brief?: (simplegoactor.client.IPlayerBrief|null);

            /** PlayerInfoPush serverTimeMs. */
            public serverTimeMs: (number|Long);

            /**
             * Creates a new PlayerInfoPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns PlayerInfoPush instance
             */
            public static create(properties?: simplegoactor.client.IPlayerInfoPush): simplegoactor.client.PlayerInfoPush;

            /**
             * Encodes the specified PlayerInfoPush message. Does not implicitly {@link simplegoactor.client.PlayerInfoPush.verify|verify} messages.
             * @param message PlayerInfoPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IPlayerInfoPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified PlayerInfoPush message, length delimited. Does not implicitly {@link simplegoactor.client.PlayerInfoPush.verify|verify} messages.
             * @param message PlayerInfoPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IPlayerInfoPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a PlayerInfoPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns PlayerInfoPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.PlayerInfoPush;

            /**
             * Decodes a PlayerInfoPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns PlayerInfoPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.PlayerInfoPush;

            /**
             * Verifies a PlayerInfoPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a PlayerInfoPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns PlayerInfoPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.PlayerInfoPush;

            /**
             * Creates a plain object from a PlayerInfoPush message. Also converts values to other types if specified.
             * @param message PlayerInfoPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.PlayerInfoPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this PlayerInfoPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for PlayerInfoPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an AccountKickedPush. */
        interface IAccountKickedPush {

            /** AccountKickedPush reason */
            reason?: (simplegoactor.client.LogoutReason|null);

            /** AccountKickedPush message */
            message?: (string|null);
        }

        /** Represents an AccountKickedPush. */
        class AccountKickedPush implements IAccountKickedPush {

            /**
             * Constructs a new AccountKickedPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IAccountKickedPush);

            /** AccountKickedPush reason. */
            public reason: simplegoactor.client.LogoutReason;

            /** AccountKickedPush message. */
            public message: string;

            /**
             * Creates a new AccountKickedPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns AccountKickedPush instance
             */
            public static create(properties?: simplegoactor.client.IAccountKickedPush): simplegoactor.client.AccountKickedPush;

            /**
             * Encodes the specified AccountKickedPush message. Does not implicitly {@link simplegoactor.client.AccountKickedPush.verify|verify} messages.
             * @param message AccountKickedPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IAccountKickedPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified AccountKickedPush message, length delimited. Does not implicitly {@link simplegoactor.client.AccountKickedPush.verify|verify} messages.
             * @param message AccountKickedPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IAccountKickedPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an AccountKickedPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns AccountKickedPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.AccountKickedPush;

            /**
             * Decodes an AccountKickedPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns AccountKickedPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.AccountKickedPush;

            /**
             * Verifies an AccountKickedPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an AccountKickedPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns AccountKickedPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.AccountKickedPush;

            /**
             * Creates a plain object from an AccountKickedPush message. Also converts values to other types if specified.
             * @param message AccountKickedPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.AccountKickedPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this AccountKickedPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for AccountKickedPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ClockSyncPush. */
        interface IClockSyncPush {

            /** ClockSyncPush serverTimeMs */
            serverTimeMs?: (number|Long|null);

            /** ClockSyncPush offsetMs */
            offsetMs?: (number|Long|null);
        }

        /** Represents a ClockSyncPush. */
        class ClockSyncPush implements IClockSyncPush {

            /**
             * Constructs a new ClockSyncPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IClockSyncPush);

            /** ClockSyncPush serverTimeMs. */
            public serverTimeMs: (number|Long);

            /** ClockSyncPush offsetMs. */
            public offsetMs: (number|Long);

            /**
             * Creates a new ClockSyncPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ClockSyncPush instance
             */
            public static create(properties?: simplegoactor.client.IClockSyncPush): simplegoactor.client.ClockSyncPush;

            /**
             * Encodes the specified ClockSyncPush message. Does not implicitly {@link simplegoactor.client.ClockSyncPush.verify|verify} messages.
             * @param message ClockSyncPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IClockSyncPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ClockSyncPush message, length delimited. Does not implicitly {@link simplegoactor.client.ClockSyncPush.verify|verify} messages.
             * @param message ClockSyncPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IClockSyncPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ClockSyncPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ClockSyncPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.ClockSyncPush;

            /**
             * Decodes a ClockSyncPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ClockSyncPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.ClockSyncPush;

            /**
             * Verifies a ClockSyncPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ClockSyncPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ClockSyncPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.ClockSyncPush;

            /**
             * Creates a plain object from a ClockSyncPush message. Also converts values to other types if specified.
             * @param message ClockSyncPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.ClockSyncPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ClockSyncPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ClockSyncPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** LogoutReason enum. */
        enum LogoutReason {
            LOGOUT_REASON_NONE = 0,
            LOGOUT_OTHER_LOGIN = 1,
            LOGOUT_SERVER_SHUTDOWN = 2,
            LOGOUT_HEARTBEAT_TIMEOUT = 3,
            LOGOUT_ADMIN_KICK = 4
        }

        /** Properties of a GetPlayerStatusReq. */
        interface IGetPlayerStatusReq {
        }

        /** Represents a GetPlayerStatusReq. */
        class GetPlayerStatusReq implements IGetPlayerStatusReq {

            /**
             * Constructs a new GetPlayerStatusReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGetPlayerStatusReq);

            /**
             * Creates a new GetPlayerStatusReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GetPlayerStatusReq instance
             */
            public static create(properties?: simplegoactor.client.IGetPlayerStatusReq): simplegoactor.client.GetPlayerStatusReq;

            /**
             * Encodes the specified GetPlayerStatusReq message. Does not implicitly {@link simplegoactor.client.GetPlayerStatusReq.verify|verify} messages.
             * @param message GetPlayerStatusReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGetPlayerStatusReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GetPlayerStatusReq message, length delimited. Does not implicitly {@link simplegoactor.client.GetPlayerStatusReq.verify|verify} messages.
             * @param message GetPlayerStatusReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGetPlayerStatusReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GetPlayerStatusReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GetPlayerStatusReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GetPlayerStatusReq;

            /**
             * Decodes a GetPlayerStatusReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GetPlayerStatusReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GetPlayerStatusReq;

            /**
             * Verifies a GetPlayerStatusReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GetPlayerStatusReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GetPlayerStatusReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GetPlayerStatusReq;

            /**
             * Creates a plain object from a GetPlayerStatusReq message. Also converts values to other types if specified.
             * @param message GetPlayerStatusReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GetPlayerStatusReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GetPlayerStatusReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GetPlayerStatusReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GetPlayerStatusResp. */
        interface IGetPlayerStatusResp {

            /** GetPlayerStatusResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** GetPlayerStatusResp coins */
            coins?: (number|Long|null);

            /** GetPlayerStatusResp gems */
            gems?: (number|Long|null);

            /** GetPlayerStatusResp activeRoomId */
            activeRoomId?: (string|null);
        }

        /** Represents a GetPlayerStatusResp. */
        class GetPlayerStatusResp implements IGetPlayerStatusResp {

            /**
             * Constructs a new GetPlayerStatusResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGetPlayerStatusResp);

            /** GetPlayerStatusResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** GetPlayerStatusResp coins. */
            public coins: (number|Long);

            /** GetPlayerStatusResp gems. */
            public gems: (number|Long);

            /** GetPlayerStatusResp activeRoomId. */
            public activeRoomId: string;

            /**
             * Creates a new GetPlayerStatusResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GetPlayerStatusResp instance
             */
            public static create(properties?: simplegoactor.client.IGetPlayerStatusResp): simplegoactor.client.GetPlayerStatusResp;

            /**
             * Encodes the specified GetPlayerStatusResp message. Does not implicitly {@link simplegoactor.client.GetPlayerStatusResp.verify|verify} messages.
             * @param message GetPlayerStatusResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGetPlayerStatusResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GetPlayerStatusResp message, length delimited. Does not implicitly {@link simplegoactor.client.GetPlayerStatusResp.verify|verify} messages.
             * @param message GetPlayerStatusResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGetPlayerStatusResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GetPlayerStatusResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GetPlayerStatusResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GetPlayerStatusResp;

            /**
             * Decodes a GetPlayerStatusResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GetPlayerStatusResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GetPlayerStatusResp;

            /**
             * Verifies a GetPlayerStatusResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GetPlayerStatusResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GetPlayerStatusResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GetPlayerStatusResp;

            /**
             * Creates a plain object from a GetPlayerStatusResp message. Also converts values to other types if specified.
             * @param message GetPlayerStatusResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GetPlayerStatusResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GetPlayerStatusResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GetPlayerStatusResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a PlayerCurrencyPush. */
        interface IPlayerCurrencyPush {

            /** PlayerCurrencyPush coins */
            coins?: (number|Long|null);

            /** PlayerCurrencyPush gems */
            gems?: (number|Long|null);

            /** PlayerCurrencyPush gemsDelta */
            gemsDelta?: (number|Long|null);

            /** PlayerCurrencyPush reason */
            reason?: (string|null);
        }

        /** Represents a PlayerCurrencyPush. */
        class PlayerCurrencyPush implements IPlayerCurrencyPush {

            /**
             * Constructs a new PlayerCurrencyPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IPlayerCurrencyPush);

            /** PlayerCurrencyPush coins. */
            public coins: (number|Long);

            /** PlayerCurrencyPush gems. */
            public gems: (number|Long);

            /** PlayerCurrencyPush gemsDelta. */
            public gemsDelta: (number|Long);

            /** PlayerCurrencyPush reason. */
            public reason: string;

            /**
             * Creates a new PlayerCurrencyPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns PlayerCurrencyPush instance
             */
            public static create(properties?: simplegoactor.client.IPlayerCurrencyPush): simplegoactor.client.PlayerCurrencyPush;

            /**
             * Encodes the specified PlayerCurrencyPush message. Does not implicitly {@link simplegoactor.client.PlayerCurrencyPush.verify|verify} messages.
             * @param message PlayerCurrencyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IPlayerCurrencyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified PlayerCurrencyPush message, length delimited. Does not implicitly {@link simplegoactor.client.PlayerCurrencyPush.verify|verify} messages.
             * @param message PlayerCurrencyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IPlayerCurrencyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a PlayerCurrencyPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns PlayerCurrencyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.PlayerCurrencyPush;

            /**
             * Decodes a PlayerCurrencyPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns PlayerCurrencyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.PlayerCurrencyPush;

            /**
             * Verifies a PlayerCurrencyPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a PlayerCurrencyPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns PlayerCurrencyPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.PlayerCurrencyPush;

            /**
             * Creates a plain object from a PlayerCurrencyPush message. Also converts values to other types if specified.
             * @param message PlayerCurrencyPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.PlayerCurrencyPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this PlayerCurrencyPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for PlayerCurrencyPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a CreateRoomReq. */
        interface ICreateRoomReq {

            /** CreateRoomReq conf */
            conf?: (simplegoactor.client.IRoomConf|null);
        }

        /** Represents a CreateRoomReq. */
        class CreateRoomReq implements ICreateRoomReq {

            /**
             * Constructs a new CreateRoomReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.ICreateRoomReq);

            /** CreateRoomReq conf. */
            public conf?: (simplegoactor.client.IRoomConf|null);

            /**
             * Creates a new CreateRoomReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns CreateRoomReq instance
             */
            public static create(properties?: simplegoactor.client.ICreateRoomReq): simplegoactor.client.CreateRoomReq;

            /**
             * Encodes the specified CreateRoomReq message. Does not implicitly {@link simplegoactor.client.CreateRoomReq.verify|verify} messages.
             * @param message CreateRoomReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.ICreateRoomReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified CreateRoomReq message, length delimited. Does not implicitly {@link simplegoactor.client.CreateRoomReq.verify|verify} messages.
             * @param message CreateRoomReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.ICreateRoomReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a CreateRoomReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns CreateRoomReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.CreateRoomReq;

            /**
             * Decodes a CreateRoomReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns CreateRoomReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.CreateRoomReq;

            /**
             * Verifies a CreateRoomReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a CreateRoomReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns CreateRoomReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.CreateRoomReq;

            /**
             * Creates a plain object from a CreateRoomReq message. Also converts values to other types if specified.
             * @param message CreateRoomReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.CreateRoomReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this CreateRoomReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for CreateRoomReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a CreateRoomResp. */
        interface ICreateRoomResp {

            /** CreateRoomResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** CreateRoomResp room */
            room?: (simplegoactor.client.IRoomSnapshot|null);

            /** CreateRoomResp leftGems */
            leftGems?: (number|Long|null);
        }

        /** Represents a CreateRoomResp. */
        class CreateRoomResp implements ICreateRoomResp {

            /**
             * Constructs a new CreateRoomResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.ICreateRoomResp);

            /** CreateRoomResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** CreateRoomResp room. */
            public room?: (simplegoactor.client.IRoomSnapshot|null);

            /** CreateRoomResp leftGems. */
            public leftGems: (number|Long);

            /**
             * Creates a new CreateRoomResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns CreateRoomResp instance
             */
            public static create(properties?: simplegoactor.client.ICreateRoomResp): simplegoactor.client.CreateRoomResp;

            /**
             * Encodes the specified CreateRoomResp message. Does not implicitly {@link simplegoactor.client.CreateRoomResp.verify|verify} messages.
             * @param message CreateRoomResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.ICreateRoomResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified CreateRoomResp message, length delimited. Does not implicitly {@link simplegoactor.client.CreateRoomResp.verify|verify} messages.
             * @param message CreateRoomResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.ICreateRoomResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a CreateRoomResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns CreateRoomResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.CreateRoomResp;

            /**
             * Decodes a CreateRoomResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns CreateRoomResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.CreateRoomResp;

            /**
             * Verifies a CreateRoomResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a CreateRoomResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns CreateRoomResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.CreateRoomResp;

            /**
             * Creates a plain object from a CreateRoomResp message. Also converts values to other types if specified.
             * @param message CreateRoomResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.CreateRoomResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this CreateRoomResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for CreateRoomResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an EnterRoomReq. */
        interface IEnterRoomReq {

            /** EnterRoomReq roomId */
            roomId?: (string|null);
        }

        /** Represents an EnterRoomReq. */
        class EnterRoomReq implements IEnterRoomReq {

            /**
             * Constructs a new EnterRoomReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IEnterRoomReq);

            /** EnterRoomReq roomId. */
            public roomId: string;

            /**
             * Creates a new EnterRoomReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns EnterRoomReq instance
             */
            public static create(properties?: simplegoactor.client.IEnterRoomReq): simplegoactor.client.EnterRoomReq;

            /**
             * Encodes the specified EnterRoomReq message. Does not implicitly {@link simplegoactor.client.EnterRoomReq.verify|verify} messages.
             * @param message EnterRoomReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IEnterRoomReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified EnterRoomReq message, length delimited. Does not implicitly {@link simplegoactor.client.EnterRoomReq.verify|verify} messages.
             * @param message EnterRoomReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IEnterRoomReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an EnterRoomReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns EnterRoomReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.EnterRoomReq;

            /**
             * Decodes an EnterRoomReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns EnterRoomReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.EnterRoomReq;

            /**
             * Verifies an EnterRoomReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an EnterRoomReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns EnterRoomReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.EnterRoomReq;

            /**
             * Creates a plain object from an EnterRoomReq message. Also converts values to other types if specified.
             * @param message EnterRoomReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.EnterRoomReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this EnterRoomReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for EnterRoomReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an EnterRoomResp. */
        interface IEnterRoomResp {

            /** EnterRoomResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** EnterRoomResp room */
            room?: (simplegoactor.client.IRoomSnapshot|null);
        }

        /** Represents an EnterRoomResp. */
        class EnterRoomResp implements IEnterRoomResp {

            /**
             * Constructs a new EnterRoomResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IEnterRoomResp);

            /** EnterRoomResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** EnterRoomResp room. */
            public room?: (simplegoactor.client.IRoomSnapshot|null);

            /**
             * Creates a new EnterRoomResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns EnterRoomResp instance
             */
            public static create(properties?: simplegoactor.client.IEnterRoomResp): simplegoactor.client.EnterRoomResp;

            /**
             * Encodes the specified EnterRoomResp message. Does not implicitly {@link simplegoactor.client.EnterRoomResp.verify|verify} messages.
             * @param message EnterRoomResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IEnterRoomResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified EnterRoomResp message, length delimited. Does not implicitly {@link simplegoactor.client.EnterRoomResp.verify|verify} messages.
             * @param message EnterRoomResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IEnterRoomResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an EnterRoomResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns EnterRoomResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.EnterRoomResp;

            /**
             * Decodes an EnterRoomResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns EnterRoomResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.EnterRoomResp;

            /**
             * Verifies an EnterRoomResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an EnterRoomResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns EnterRoomResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.EnterRoomResp;

            /**
             * Creates a plain object from an EnterRoomResp message. Also converts values to other types if specified.
             * @param message EnterRoomResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.EnterRoomResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this EnterRoomResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for EnterRoomResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ReconnectRoomReq. */
        interface IReconnectRoomReq {

            /** ReconnectRoomReq roomId */
            roomId?: (string|null);
        }

        /** Represents a ReconnectRoomReq. */
        class ReconnectRoomReq implements IReconnectRoomReq {

            /**
             * Constructs a new ReconnectRoomReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IReconnectRoomReq);

            /** ReconnectRoomReq roomId. */
            public roomId: string;

            /**
             * Creates a new ReconnectRoomReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ReconnectRoomReq instance
             */
            public static create(properties?: simplegoactor.client.IReconnectRoomReq): simplegoactor.client.ReconnectRoomReq;

            /**
             * Encodes the specified ReconnectRoomReq message. Does not implicitly {@link simplegoactor.client.ReconnectRoomReq.verify|verify} messages.
             * @param message ReconnectRoomReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IReconnectRoomReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ReconnectRoomReq message, length delimited. Does not implicitly {@link simplegoactor.client.ReconnectRoomReq.verify|verify} messages.
             * @param message ReconnectRoomReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IReconnectRoomReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ReconnectRoomReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ReconnectRoomReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.ReconnectRoomReq;

            /**
             * Decodes a ReconnectRoomReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ReconnectRoomReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.ReconnectRoomReq;

            /**
             * Verifies a ReconnectRoomReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ReconnectRoomReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ReconnectRoomReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.ReconnectRoomReq;

            /**
             * Creates a plain object from a ReconnectRoomReq message. Also converts values to other types if specified.
             * @param message ReconnectRoomReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.ReconnectRoomReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ReconnectRoomReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ReconnectRoomReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ReconnectRoomResp. */
        interface IReconnectRoomResp {

            /** ReconnectRoomResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** ReconnectRoomResp room */
            room?: (simplegoactor.client.IRoomSnapshot|null);
        }

        /** Represents a ReconnectRoomResp. */
        class ReconnectRoomResp implements IReconnectRoomResp {

            /**
             * Constructs a new ReconnectRoomResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IReconnectRoomResp);

            /** ReconnectRoomResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** ReconnectRoomResp room. */
            public room?: (simplegoactor.client.IRoomSnapshot|null);

            /**
             * Creates a new ReconnectRoomResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ReconnectRoomResp instance
             */
            public static create(properties?: simplegoactor.client.IReconnectRoomResp): simplegoactor.client.ReconnectRoomResp;

            /**
             * Encodes the specified ReconnectRoomResp message. Does not implicitly {@link simplegoactor.client.ReconnectRoomResp.verify|verify} messages.
             * @param message ReconnectRoomResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IReconnectRoomResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ReconnectRoomResp message, length delimited. Does not implicitly {@link simplegoactor.client.ReconnectRoomResp.verify|verify} messages.
             * @param message ReconnectRoomResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IReconnectRoomResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ReconnectRoomResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ReconnectRoomResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.ReconnectRoomResp;

            /**
             * Decodes a ReconnectRoomResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ReconnectRoomResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.ReconnectRoomResp;

            /**
             * Verifies a ReconnectRoomResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ReconnectRoomResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ReconnectRoomResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.ReconnectRoomResp;

            /**
             * Creates a plain object from a ReconnectRoomResp message. Also converts values to other types if specified.
             * @param message ReconnectRoomResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.ReconnectRoomResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ReconnectRoomResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ReconnectRoomResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GetHistoryListReq. */
        interface IGetHistoryListReq {
        }

        /** Represents a GetHistoryListReq. */
        class GetHistoryListReq implements IGetHistoryListReq {

            /**
             * Constructs a new GetHistoryListReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGetHistoryListReq);

            /**
             * Creates a new GetHistoryListReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GetHistoryListReq instance
             */
            public static create(properties?: simplegoactor.client.IGetHistoryListReq): simplegoactor.client.GetHistoryListReq;

            /**
             * Encodes the specified GetHistoryListReq message. Does not implicitly {@link simplegoactor.client.GetHistoryListReq.verify|verify} messages.
             * @param message GetHistoryListReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGetHistoryListReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GetHistoryListReq message, length delimited. Does not implicitly {@link simplegoactor.client.GetHistoryListReq.verify|verify} messages.
             * @param message GetHistoryListReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGetHistoryListReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GetHistoryListReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GetHistoryListReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GetHistoryListReq;

            /**
             * Decodes a GetHistoryListReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GetHistoryListReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GetHistoryListReq;

            /**
             * Verifies a GetHistoryListReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GetHistoryListReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GetHistoryListReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GetHistoryListReq;

            /**
             * Creates a plain object from a GetHistoryListReq message. Also converts values to other types if specified.
             * @param message GetHistoryListReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GetHistoryListReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GetHistoryListReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GetHistoryListReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GetHistoryListResp. */
        interface IGetHistoryListResp {

            /** GetHistoryListResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** GetHistoryListResp history */
            history?: (simplegoactor.client.IRoomHistorySummary[]|null);
        }

        /** Represents a GetHistoryListResp. */
        class GetHistoryListResp implements IGetHistoryListResp {

            /**
             * Constructs a new GetHistoryListResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGetHistoryListResp);

            /** GetHistoryListResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** GetHistoryListResp history. */
            public history: simplegoactor.client.IRoomHistorySummary[];

            /**
             * Creates a new GetHistoryListResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GetHistoryListResp instance
             */
            public static create(properties?: simplegoactor.client.IGetHistoryListResp): simplegoactor.client.GetHistoryListResp;

            /**
             * Encodes the specified GetHistoryListResp message. Does not implicitly {@link simplegoactor.client.GetHistoryListResp.verify|verify} messages.
             * @param message GetHistoryListResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGetHistoryListResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GetHistoryListResp message, length delimited. Does not implicitly {@link simplegoactor.client.GetHistoryListResp.verify|verify} messages.
             * @param message GetHistoryListResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGetHistoryListResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GetHistoryListResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GetHistoryListResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GetHistoryListResp;

            /**
             * Decodes a GetHistoryListResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GetHistoryListResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GetHistoryListResp;

            /**
             * Verifies a GetHistoryListResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GetHistoryListResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GetHistoryListResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GetHistoryListResp;

            /**
             * Creates a plain object from a GetHistoryListResp message. Also converts values to other types if specified.
             * @param message GetHistoryListResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GetHistoryListResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GetHistoryListResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GetHistoryListResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GetRoomGamesReq. */
        interface IGetRoomGamesReq {

            /** GetRoomGamesReq roomUuid */
            roomUuid?: (string|null);
        }

        /** Represents a GetRoomGamesReq. */
        class GetRoomGamesReq implements IGetRoomGamesReq {

            /**
             * Constructs a new GetRoomGamesReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGetRoomGamesReq);

            /** GetRoomGamesReq roomUuid. */
            public roomUuid: string;

            /**
             * Creates a new GetRoomGamesReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GetRoomGamesReq instance
             */
            public static create(properties?: simplegoactor.client.IGetRoomGamesReq): simplegoactor.client.GetRoomGamesReq;

            /**
             * Encodes the specified GetRoomGamesReq message. Does not implicitly {@link simplegoactor.client.GetRoomGamesReq.verify|verify} messages.
             * @param message GetRoomGamesReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGetRoomGamesReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GetRoomGamesReq message, length delimited. Does not implicitly {@link simplegoactor.client.GetRoomGamesReq.verify|verify} messages.
             * @param message GetRoomGamesReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGetRoomGamesReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GetRoomGamesReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GetRoomGamesReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GetRoomGamesReq;

            /**
             * Decodes a GetRoomGamesReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GetRoomGamesReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GetRoomGamesReq;

            /**
             * Verifies a GetRoomGamesReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GetRoomGamesReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GetRoomGamesReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GetRoomGamesReq;

            /**
             * Creates a plain object from a GetRoomGamesReq message. Also converts values to other types if specified.
             * @param message GetRoomGamesReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GetRoomGamesReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GetRoomGamesReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GetRoomGamesReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GetRoomGamesResp. */
        interface IGetRoomGamesResp {

            /** GetRoomGamesResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** GetRoomGamesResp games */
            games?: (simplegoactor.client.IRoomGameSummary[]|null);
        }

        /** Represents a GetRoomGamesResp. */
        class GetRoomGamesResp implements IGetRoomGamesResp {

            /**
             * Constructs a new GetRoomGamesResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGetRoomGamesResp);

            /** GetRoomGamesResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** GetRoomGamesResp games. */
            public games: simplegoactor.client.IRoomGameSummary[];

            /**
             * Creates a new GetRoomGamesResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GetRoomGamesResp instance
             */
            public static create(properties?: simplegoactor.client.IGetRoomGamesResp): simplegoactor.client.GetRoomGamesResp;

            /**
             * Encodes the specified GetRoomGamesResp message. Does not implicitly {@link simplegoactor.client.GetRoomGamesResp.verify|verify} messages.
             * @param message GetRoomGamesResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGetRoomGamesResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GetRoomGamesResp message, length delimited. Does not implicitly {@link simplegoactor.client.GetRoomGamesResp.verify|verify} messages.
             * @param message GetRoomGamesResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGetRoomGamesResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GetRoomGamesResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GetRoomGamesResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GetRoomGamesResp;

            /**
             * Decodes a GetRoomGamesResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GetRoomGamesResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GetRoomGamesResp;

            /**
             * Verifies a GetRoomGamesResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GetRoomGamesResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GetRoomGamesResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GetRoomGamesResp;

            /**
             * Creates a plain object from a GetRoomGamesResp message. Also converts values to other types if specified.
             * @param message GetRoomGamesResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GetRoomGamesResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GetRoomGamesResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GetRoomGamesResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GetGameReplayReq. */
        interface IGetGameReplayReq {

            /** GetGameReplayReq roomUuid */
            roomUuid?: (string|null);

            /** GetGameReplayReq gameIndex */
            gameIndex?: (number|null);
        }

        /** Represents a GetGameReplayReq. */
        class GetGameReplayReq implements IGetGameReplayReq {

            /**
             * Constructs a new GetGameReplayReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGetGameReplayReq);

            /** GetGameReplayReq roomUuid. */
            public roomUuid: string;

            /** GetGameReplayReq gameIndex. */
            public gameIndex: number;

            /**
             * Creates a new GetGameReplayReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GetGameReplayReq instance
             */
            public static create(properties?: simplegoactor.client.IGetGameReplayReq): simplegoactor.client.GetGameReplayReq;

            /**
             * Encodes the specified GetGameReplayReq message. Does not implicitly {@link simplegoactor.client.GetGameReplayReq.verify|verify} messages.
             * @param message GetGameReplayReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGetGameReplayReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GetGameReplayReq message, length delimited. Does not implicitly {@link simplegoactor.client.GetGameReplayReq.verify|verify} messages.
             * @param message GetGameReplayReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGetGameReplayReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GetGameReplayReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GetGameReplayReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GetGameReplayReq;

            /**
             * Decodes a GetGameReplayReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GetGameReplayReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GetGameReplayReq;

            /**
             * Verifies a GetGameReplayReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GetGameReplayReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GetGameReplayReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GetGameReplayReq;

            /**
             * Creates a plain object from a GetGameReplayReq message. Also converts values to other types if specified.
             * @param message GetGameReplayReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GetGameReplayReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GetGameReplayReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GetGameReplayReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GetGameReplayResp. */
        interface IGetGameReplayResp {

            /** GetGameReplayResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** GetGameReplayResp detail */
            detail?: (simplegoactor.client.IGameReplayDetail|null);
        }

        /** Represents a GetGameReplayResp. */
        class GetGameReplayResp implements IGetGameReplayResp {

            /**
             * Constructs a new GetGameReplayResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGetGameReplayResp);

            /** GetGameReplayResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** GetGameReplayResp detail. */
            public detail?: (simplegoactor.client.IGameReplayDetail|null);

            /**
             * Creates a new GetGameReplayResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GetGameReplayResp instance
             */
            public static create(properties?: simplegoactor.client.IGetGameReplayResp): simplegoactor.client.GetGameReplayResp;

            /**
             * Encodes the specified GetGameReplayResp message. Does not implicitly {@link simplegoactor.client.GetGameReplayResp.verify|verify} messages.
             * @param message GetGameReplayResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGetGameReplayResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GetGameReplayResp message, length delimited. Does not implicitly {@link simplegoactor.client.GetGameReplayResp.verify|verify} messages.
             * @param message GetGameReplayResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGetGameReplayResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GetGameReplayResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GetGameReplayResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GetGameReplayResp;

            /**
             * Decodes a GetGameReplayResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GetGameReplayResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GetGameReplayResp;

            /**
             * Verifies a GetGameReplayResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GetGameReplayResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GetGameReplayResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GetGameReplayResp;

            /**
             * Creates a plain object from a GetGameReplayResp message. Also converts values to other types if specified.
             * @param message GetGameReplayResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GetGameReplayResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GetGameReplayResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GetGameReplayResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomHistorySeat. */
        interface IRoomHistorySeat {

            /** RoomHistorySeat playerId */
            playerId?: (number|Long|null);

            /** RoomHistorySeat nickname */
            nickname?: (string|null);

            /** RoomHistorySeat score */
            score?: (number|null);

            /** RoomHistorySeat isBot */
            isBot?: (boolean|null);
        }

        /** Represents a RoomHistorySeat. */
        class RoomHistorySeat implements IRoomHistorySeat {

            /**
             * Constructs a new RoomHistorySeat.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomHistorySeat);

            /** RoomHistorySeat playerId. */
            public playerId: (number|Long);

            /** RoomHistorySeat nickname. */
            public nickname: string;

            /** RoomHistorySeat score. */
            public score: number;

            /** RoomHistorySeat isBot. */
            public isBot: boolean;

            /**
             * Creates a new RoomHistorySeat instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomHistorySeat instance
             */
            public static create(properties?: simplegoactor.client.IRoomHistorySeat): simplegoactor.client.RoomHistorySeat;

            /**
             * Encodes the specified RoomHistorySeat message. Does not implicitly {@link simplegoactor.client.RoomHistorySeat.verify|verify} messages.
             * @param message RoomHistorySeat message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomHistorySeat, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomHistorySeat message, length delimited. Does not implicitly {@link simplegoactor.client.RoomHistorySeat.verify|verify} messages.
             * @param message RoomHistorySeat message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomHistorySeat, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomHistorySeat message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomHistorySeat
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomHistorySeat;

            /**
             * Decodes a RoomHistorySeat message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomHistorySeat
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomHistorySeat;

            /**
             * Verifies a RoomHistorySeat message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomHistorySeat message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomHistorySeat
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomHistorySeat;

            /**
             * Creates a plain object from a RoomHistorySeat message. Also converts values to other types if specified.
             * @param message RoomHistorySeat
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomHistorySeat, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomHistorySeat to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomHistorySeat
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomHistorySummary. */
        interface IRoomHistorySummary {

            /** RoomHistorySummary roomUuid */
            roomUuid?: (string|null);

            /** RoomHistorySummary roomId */
            roomId?: (string|null);

            /** RoomHistorySummary gameType */
            gameType?: (simplegoactor.client.GameType|null);

            /** RoomHistorySummary totalGames */
            totalGames?: (number|null);

            /** RoomHistorySummary createTime */
            createTime?: (number|Long|null);

            /** RoomHistorySummary seats */
            seats?: (simplegoactor.client.IRoomHistorySeat[]|null);
        }

        /** Represents a RoomHistorySummary. */
        class RoomHistorySummary implements IRoomHistorySummary {

            /**
             * Constructs a new RoomHistorySummary.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomHistorySummary);

            /** RoomHistorySummary roomUuid. */
            public roomUuid: string;

            /** RoomHistorySummary roomId. */
            public roomId: string;

            /** RoomHistorySummary gameType. */
            public gameType: simplegoactor.client.GameType;

            /** RoomHistorySummary totalGames. */
            public totalGames: number;

            /** RoomHistorySummary createTime. */
            public createTime: (number|Long);

            /** RoomHistorySummary seats. */
            public seats: simplegoactor.client.IRoomHistorySeat[];

            /**
             * Creates a new RoomHistorySummary instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomHistorySummary instance
             */
            public static create(properties?: simplegoactor.client.IRoomHistorySummary): simplegoactor.client.RoomHistorySummary;

            /**
             * Encodes the specified RoomHistorySummary message. Does not implicitly {@link simplegoactor.client.RoomHistorySummary.verify|verify} messages.
             * @param message RoomHistorySummary message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomHistorySummary, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomHistorySummary message, length delimited. Does not implicitly {@link simplegoactor.client.RoomHistorySummary.verify|verify} messages.
             * @param message RoomHistorySummary message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomHistorySummary, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomHistorySummary message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomHistorySummary
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomHistorySummary;

            /**
             * Decodes a RoomHistorySummary message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomHistorySummary
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomHistorySummary;

            /**
             * Verifies a RoomHistorySummary message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomHistorySummary message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomHistorySummary
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomHistorySummary;

            /**
             * Creates a plain object from a RoomHistorySummary message. Also converts values to other types if specified.
             * @param message RoomHistorySummary
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomHistorySummary, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomHistorySummary to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomHistorySummary
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGameSummary. */
        interface IRoomGameSummary {

            /** RoomGameSummary gameIndex */
            gameIndex?: (number|null);

            /** RoomGameSummary createTime */
            createTime?: (number|Long|null);

            /** RoomGameSummary scores */
            scores?: (number[]|null);
        }

        /** Represents a RoomGameSummary. */
        class RoomGameSummary implements IRoomGameSummary {

            /**
             * Constructs a new RoomGameSummary.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGameSummary);

            /** RoomGameSummary gameIndex. */
            public gameIndex: number;

            /** RoomGameSummary createTime. */
            public createTime: (number|Long);

            /** RoomGameSummary scores. */
            public scores: number[];

            /**
             * Creates a new RoomGameSummary instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGameSummary instance
             */
            public static create(properties?: simplegoactor.client.IRoomGameSummary): simplegoactor.client.RoomGameSummary;

            /**
             * Encodes the specified RoomGameSummary message. Does not implicitly {@link simplegoactor.client.RoomGameSummary.verify|verify} messages.
             * @param message RoomGameSummary message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGameSummary, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGameSummary message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGameSummary.verify|verify} messages.
             * @param message RoomGameSummary message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGameSummary, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGameSummary message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGameSummary
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGameSummary;

            /**
             * Decodes a RoomGameSummary message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGameSummary
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGameSummary;

            /**
             * Verifies a RoomGameSummary message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGameSummary message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGameSummary
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGameSummary;

            /**
             * Creates a plain object from a RoomGameSummary message. Also converts values to other types if specified.
             * @param message RoomGameSummary
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGameSummary, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGameSummary to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGameSummary
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ReplaySeatHolds. */
        interface IReplaySeatHolds {

            /** ReplaySeatHolds holds */
            holds?: (number[]|null);
        }

        /** Represents a ReplaySeatHolds. */
        class ReplaySeatHolds implements IReplaySeatHolds {

            /**
             * Constructs a new ReplaySeatHolds.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IReplaySeatHolds);

            /** ReplaySeatHolds holds. */
            public holds: number[];

            /**
             * Creates a new ReplaySeatHolds instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ReplaySeatHolds instance
             */
            public static create(properties?: simplegoactor.client.IReplaySeatHolds): simplegoactor.client.ReplaySeatHolds;

            /**
             * Encodes the specified ReplaySeatHolds message. Does not implicitly {@link simplegoactor.client.ReplaySeatHolds.verify|verify} messages.
             * @param message ReplaySeatHolds message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IReplaySeatHolds, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ReplaySeatHolds message, length delimited. Does not implicitly {@link simplegoactor.client.ReplaySeatHolds.verify|verify} messages.
             * @param message ReplaySeatHolds message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IReplaySeatHolds, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ReplaySeatHolds message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ReplaySeatHolds
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.ReplaySeatHolds;

            /**
             * Decodes a ReplaySeatHolds message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ReplaySeatHolds
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.ReplaySeatHolds;

            /**
             * Verifies a ReplaySeatHolds message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ReplaySeatHolds message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ReplaySeatHolds
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.ReplaySeatHolds;

            /**
             * Creates a plain object from a ReplaySeatHolds message. Also converts values to other types if specified.
             * @param message ReplaySeatHolds
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.ReplaySeatHolds, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ReplaySeatHolds to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ReplaySeatHolds
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ReplayBaseInfo. */
        interface IReplayBaseInfo {

            /** ReplayBaseInfo gameType */
            gameType?: (simplegoactor.client.GameType|null);

            /** ReplayBaseInfo buttonSeat */
            buttonSeat?: (number|null);

            /** ReplayBaseInfo huanPaiMethod */
            huanPaiMethod?: (simplegoactor.client.HuanPaiMethod|null);

            /** ReplayBaseInfo dingQueSuits */
            dingQueSuits?: (simplegoactor.client.TileSuit[]|null);

            /** ReplayBaseInfo seatHolds */
            seatHolds?: (simplegoactor.client.IReplaySeatHolds[]|null);
        }

        /** Represents a ReplayBaseInfo. */
        class ReplayBaseInfo implements IReplayBaseInfo {

            /**
             * Constructs a new ReplayBaseInfo.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IReplayBaseInfo);

            /** ReplayBaseInfo gameType. */
            public gameType: simplegoactor.client.GameType;

            /** ReplayBaseInfo buttonSeat. */
            public buttonSeat: number;

            /** ReplayBaseInfo huanPaiMethod. */
            public huanPaiMethod: simplegoactor.client.HuanPaiMethod;

            /** ReplayBaseInfo dingQueSuits. */
            public dingQueSuits: simplegoactor.client.TileSuit[];

            /** ReplayBaseInfo seatHolds. */
            public seatHolds: simplegoactor.client.IReplaySeatHolds[];

            /**
             * Creates a new ReplayBaseInfo instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ReplayBaseInfo instance
             */
            public static create(properties?: simplegoactor.client.IReplayBaseInfo): simplegoactor.client.ReplayBaseInfo;

            /**
             * Encodes the specified ReplayBaseInfo message. Does not implicitly {@link simplegoactor.client.ReplayBaseInfo.verify|verify} messages.
             * @param message ReplayBaseInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IReplayBaseInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ReplayBaseInfo message, length delimited. Does not implicitly {@link simplegoactor.client.ReplayBaseInfo.verify|verify} messages.
             * @param message ReplayBaseInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IReplayBaseInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ReplayBaseInfo message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ReplayBaseInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.ReplayBaseInfo;

            /**
             * Decodes a ReplayBaseInfo message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ReplayBaseInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.ReplayBaseInfo;

            /**
             * Verifies a ReplayBaseInfo message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ReplayBaseInfo message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ReplayBaseInfo
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.ReplayBaseInfo;

            /**
             * Creates a plain object from a ReplayBaseInfo message. Also converts values to other types if specified.
             * @param message ReplayBaseInfo
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.ReplayBaseInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ReplayBaseInfo to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ReplayBaseInfo
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GameReplayDetail. */
        interface IGameReplayDetail {

            /** GameReplayDetail roomUuid */
            roomUuid?: (string|null);

            /** GameReplayDetail gameIndex */
            gameIndex?: (number|null);

            /** GameReplayDetail baseInfo */
            baseInfo?: (simplegoactor.client.IReplayBaseInfo|null);

            /** GameReplayDetail actionRecords */
            actionRecords?: (number[]|null);
        }

        /** Represents a GameReplayDetail. */
        class GameReplayDetail implements IGameReplayDetail {

            /**
             * Constructs a new GameReplayDetail.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGameReplayDetail);

            /** GameReplayDetail roomUuid. */
            public roomUuid: string;

            /** GameReplayDetail gameIndex. */
            public gameIndex: number;

            /** GameReplayDetail baseInfo. */
            public baseInfo?: (simplegoactor.client.IReplayBaseInfo|null);

            /** GameReplayDetail actionRecords. */
            public actionRecords: number[];

            /**
             * Creates a new GameReplayDetail instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GameReplayDetail instance
             */
            public static create(properties?: simplegoactor.client.IGameReplayDetail): simplegoactor.client.GameReplayDetail;

            /**
             * Encodes the specified GameReplayDetail message. Does not implicitly {@link simplegoactor.client.GameReplayDetail.verify|verify} messages.
             * @param message GameReplayDetail message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGameReplayDetail, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GameReplayDetail message, length delimited. Does not implicitly {@link simplegoactor.client.GameReplayDetail.verify|verify} messages.
             * @param message GameReplayDetail message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGameReplayDetail, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GameReplayDetail message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GameReplayDetail
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GameReplayDetail;

            /**
             * Decodes a GameReplayDetail message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GameReplayDetail
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GameReplayDetail;

            /**
             * Verifies a GameReplayDetail message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GameReplayDetail message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GameReplayDetail
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GameReplayDetail;

            /**
             * Creates a plain object from a GameReplayDetail message. Also converts values to other types if specified.
             * @param message GameReplayDetail
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GameReplayDetail, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GameReplayDetail to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GameReplayDetail
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomReadyReq. */
        interface IRoomReadyReq {
        }

        /** Represents a RoomReadyReq. */
        class RoomReadyReq implements IRoomReadyReq {

            /**
             * Constructs a new RoomReadyReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomReadyReq);

            /**
             * Creates a new RoomReadyReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomReadyReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomReadyReq): simplegoactor.client.RoomReadyReq;

            /**
             * Encodes the specified RoomReadyReq message. Does not implicitly {@link simplegoactor.client.RoomReadyReq.verify|verify} messages.
             * @param message RoomReadyReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomReadyReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomReadyReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomReadyReq.verify|verify} messages.
             * @param message RoomReadyReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomReadyReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomReadyReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomReadyReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomReadyReq;

            /**
             * Decodes a RoomReadyReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomReadyReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomReadyReq;

            /**
             * Verifies a RoomReadyReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomReadyReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomReadyReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomReadyReq;

            /**
             * Creates a plain object from a RoomReadyReq message. Also converts values to other types if specified.
             * @param message RoomReadyReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomReadyReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomReadyReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomReadyReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomReadyResp. */
        interface IRoomReadyResp {

            /** RoomReadyResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomReadyResp. */
        class RoomReadyResp implements IRoomReadyResp {

            /**
             * Constructs a new RoomReadyResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomReadyResp);

            /** RoomReadyResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomReadyResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomReadyResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomReadyResp): simplegoactor.client.RoomReadyResp;

            /**
             * Encodes the specified RoomReadyResp message. Does not implicitly {@link simplegoactor.client.RoomReadyResp.verify|verify} messages.
             * @param message RoomReadyResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomReadyResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomReadyResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomReadyResp.verify|verify} messages.
             * @param message RoomReadyResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomReadyResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomReadyResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomReadyResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomReadyResp;

            /**
             * Decodes a RoomReadyResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomReadyResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomReadyResp;

            /**
             * Verifies a RoomReadyResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomReadyResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomReadyResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomReadyResp;

            /**
             * Creates a plain object from a RoomReadyResp message. Also converts values to other types if specified.
             * @param message RoomReadyResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomReadyResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomReadyResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomReadyResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomHuanPaiReq. */
        interface IRoomHuanPaiReq {

            /** RoomHuanPaiReq tile1 */
            tile1?: (number|null);

            /** RoomHuanPaiReq tile2 */
            tile2?: (number|null);

            /** RoomHuanPaiReq tile3 */
            tile3?: (number|null);
        }

        /** Represents a RoomHuanPaiReq. */
        class RoomHuanPaiReq implements IRoomHuanPaiReq {

            /**
             * Constructs a new RoomHuanPaiReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomHuanPaiReq);

            /** RoomHuanPaiReq tile1. */
            public tile1: number;

            /** RoomHuanPaiReq tile2. */
            public tile2: number;

            /** RoomHuanPaiReq tile3. */
            public tile3: number;

            /**
             * Creates a new RoomHuanPaiReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomHuanPaiReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomHuanPaiReq): simplegoactor.client.RoomHuanPaiReq;

            /**
             * Encodes the specified RoomHuanPaiReq message. Does not implicitly {@link simplegoactor.client.RoomHuanPaiReq.verify|verify} messages.
             * @param message RoomHuanPaiReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomHuanPaiReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomHuanPaiReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomHuanPaiReq.verify|verify} messages.
             * @param message RoomHuanPaiReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomHuanPaiReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomHuanPaiReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomHuanPaiReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomHuanPaiReq;

            /**
             * Decodes a RoomHuanPaiReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomHuanPaiReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomHuanPaiReq;

            /**
             * Verifies a RoomHuanPaiReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomHuanPaiReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomHuanPaiReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomHuanPaiReq;

            /**
             * Creates a plain object from a RoomHuanPaiReq message. Also converts values to other types if specified.
             * @param message RoomHuanPaiReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomHuanPaiReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomHuanPaiReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomHuanPaiReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomHuanPaiResp. */
        interface IRoomHuanPaiResp {

            /** RoomHuanPaiResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomHuanPaiResp. */
        class RoomHuanPaiResp implements IRoomHuanPaiResp {

            /**
             * Constructs a new RoomHuanPaiResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomHuanPaiResp);

            /** RoomHuanPaiResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomHuanPaiResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomHuanPaiResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomHuanPaiResp): simplegoactor.client.RoomHuanPaiResp;

            /**
             * Encodes the specified RoomHuanPaiResp message. Does not implicitly {@link simplegoactor.client.RoomHuanPaiResp.verify|verify} messages.
             * @param message RoomHuanPaiResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomHuanPaiResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomHuanPaiResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomHuanPaiResp.verify|verify} messages.
             * @param message RoomHuanPaiResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomHuanPaiResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomHuanPaiResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomHuanPaiResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomHuanPaiResp;

            /**
             * Decodes a RoomHuanPaiResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomHuanPaiResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomHuanPaiResp;

            /**
             * Verifies a RoomHuanPaiResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomHuanPaiResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomHuanPaiResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomHuanPaiResp;

            /**
             * Creates a plain object from a RoomHuanPaiResp message. Also converts values to other types if specified.
             * @param message RoomHuanPaiResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomHuanPaiResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomHuanPaiResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomHuanPaiResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomDingQueReq. */
        interface IRoomDingQueReq {

            /** RoomDingQueReq suit */
            suit?: (simplegoactor.client.TileSuit|null);
        }

        /** Represents a RoomDingQueReq. */
        class RoomDingQueReq implements IRoomDingQueReq {

            /**
             * Constructs a new RoomDingQueReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomDingQueReq);

            /** RoomDingQueReq suit. */
            public suit: simplegoactor.client.TileSuit;

            /**
             * Creates a new RoomDingQueReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomDingQueReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomDingQueReq): simplegoactor.client.RoomDingQueReq;

            /**
             * Encodes the specified RoomDingQueReq message. Does not implicitly {@link simplegoactor.client.RoomDingQueReq.verify|verify} messages.
             * @param message RoomDingQueReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomDingQueReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomDingQueReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomDingQueReq.verify|verify} messages.
             * @param message RoomDingQueReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomDingQueReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomDingQueReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomDingQueReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomDingQueReq;

            /**
             * Decodes a RoomDingQueReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomDingQueReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomDingQueReq;

            /**
             * Verifies a RoomDingQueReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomDingQueReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomDingQueReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomDingQueReq;

            /**
             * Creates a plain object from a RoomDingQueReq message. Also converts values to other types if specified.
             * @param message RoomDingQueReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomDingQueReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomDingQueReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomDingQueReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomDingQueResp. */
        interface IRoomDingQueResp {

            /** RoomDingQueResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomDingQueResp. */
        class RoomDingQueResp implements IRoomDingQueResp {

            /**
             * Constructs a new RoomDingQueResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomDingQueResp);

            /** RoomDingQueResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomDingQueResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomDingQueResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomDingQueResp): simplegoactor.client.RoomDingQueResp;

            /**
             * Encodes the specified RoomDingQueResp message. Does not implicitly {@link simplegoactor.client.RoomDingQueResp.verify|verify} messages.
             * @param message RoomDingQueResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomDingQueResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomDingQueResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomDingQueResp.verify|verify} messages.
             * @param message RoomDingQueResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomDingQueResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomDingQueResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomDingQueResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomDingQueResp;

            /**
             * Decodes a RoomDingQueResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomDingQueResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomDingQueResp;

            /**
             * Verifies a RoomDingQueResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomDingQueResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomDingQueResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomDingQueResp;

            /**
             * Creates a plain object from a RoomDingQueResp message. Also converts values to other types if specified.
             * @param message RoomDingQueResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomDingQueResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomDingQueResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomDingQueResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomChuPaiReq. */
        interface IRoomChuPaiReq {

            /** RoomChuPaiReq tile */
            tile?: (number|null);
        }

        /** Represents a RoomChuPaiReq. */
        class RoomChuPaiReq implements IRoomChuPaiReq {

            /**
             * Constructs a new RoomChuPaiReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomChuPaiReq);

            /** RoomChuPaiReq tile. */
            public tile: number;

            /**
             * Creates a new RoomChuPaiReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomChuPaiReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomChuPaiReq): simplegoactor.client.RoomChuPaiReq;

            /**
             * Encodes the specified RoomChuPaiReq message. Does not implicitly {@link simplegoactor.client.RoomChuPaiReq.verify|verify} messages.
             * @param message RoomChuPaiReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomChuPaiReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomChuPaiReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomChuPaiReq.verify|verify} messages.
             * @param message RoomChuPaiReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomChuPaiReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomChuPaiReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomChuPaiReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomChuPaiReq;

            /**
             * Decodes a RoomChuPaiReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomChuPaiReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomChuPaiReq;

            /**
             * Verifies a RoomChuPaiReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomChuPaiReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomChuPaiReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomChuPaiReq;

            /**
             * Creates a plain object from a RoomChuPaiReq message. Also converts values to other types if specified.
             * @param message RoomChuPaiReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomChuPaiReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomChuPaiReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomChuPaiReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomChuPaiResp. */
        interface IRoomChuPaiResp {

            /** RoomChuPaiResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomChuPaiResp. */
        class RoomChuPaiResp implements IRoomChuPaiResp {

            /**
             * Constructs a new RoomChuPaiResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomChuPaiResp);

            /** RoomChuPaiResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomChuPaiResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomChuPaiResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomChuPaiResp): simplegoactor.client.RoomChuPaiResp;

            /**
             * Encodes the specified RoomChuPaiResp message. Does not implicitly {@link simplegoactor.client.RoomChuPaiResp.verify|verify} messages.
             * @param message RoomChuPaiResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomChuPaiResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomChuPaiResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomChuPaiResp.verify|verify} messages.
             * @param message RoomChuPaiResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomChuPaiResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomChuPaiResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomChuPaiResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomChuPaiResp;

            /**
             * Decodes a RoomChuPaiResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomChuPaiResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomChuPaiResp;

            /**
             * Verifies a RoomChuPaiResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomChuPaiResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomChuPaiResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomChuPaiResp;

            /**
             * Creates a plain object from a RoomChuPaiResp message. Also converts values to other types if specified.
             * @param message RoomChuPaiResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomChuPaiResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomChuPaiResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomChuPaiResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomPengReq. */
        interface IRoomPengReq {
        }

        /** Represents a RoomPengReq. */
        class RoomPengReq implements IRoomPengReq {

            /**
             * Constructs a new RoomPengReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomPengReq);

            /**
             * Creates a new RoomPengReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomPengReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomPengReq): simplegoactor.client.RoomPengReq;

            /**
             * Encodes the specified RoomPengReq message. Does not implicitly {@link simplegoactor.client.RoomPengReq.verify|verify} messages.
             * @param message RoomPengReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomPengReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomPengReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomPengReq.verify|verify} messages.
             * @param message RoomPengReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomPengReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomPengReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomPengReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomPengReq;

            /**
             * Decodes a RoomPengReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomPengReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomPengReq;

            /**
             * Verifies a RoomPengReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomPengReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomPengReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomPengReq;

            /**
             * Creates a plain object from a RoomPengReq message. Also converts values to other types if specified.
             * @param message RoomPengReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomPengReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomPengReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomPengReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomPengResp. */
        interface IRoomPengResp {

            /** RoomPengResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomPengResp. */
        class RoomPengResp implements IRoomPengResp {

            /**
             * Constructs a new RoomPengResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomPengResp);

            /** RoomPengResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomPengResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomPengResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomPengResp): simplegoactor.client.RoomPengResp;

            /**
             * Encodes the specified RoomPengResp message. Does not implicitly {@link simplegoactor.client.RoomPengResp.verify|verify} messages.
             * @param message RoomPengResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomPengResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomPengResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomPengResp.verify|verify} messages.
             * @param message RoomPengResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomPengResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomPengResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomPengResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomPengResp;

            /**
             * Decodes a RoomPengResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomPengResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomPengResp;

            /**
             * Verifies a RoomPengResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomPengResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomPengResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomPengResp;

            /**
             * Creates a plain object from a RoomPengResp message. Also converts values to other types if specified.
             * @param message RoomPengResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomPengResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomPengResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomPengResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGangReq. */
        interface IRoomGangReq {

            /** RoomGangReq tile */
            tile?: (number|null);
        }

        /** Represents a RoomGangReq. */
        class RoomGangReq implements IRoomGangReq {

            /**
             * Constructs a new RoomGangReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGangReq);

            /** RoomGangReq tile. */
            public tile: number;

            /**
             * Creates a new RoomGangReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGangReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomGangReq): simplegoactor.client.RoomGangReq;

            /**
             * Encodes the specified RoomGangReq message. Does not implicitly {@link simplegoactor.client.RoomGangReq.verify|verify} messages.
             * @param message RoomGangReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGangReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGangReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGangReq.verify|verify} messages.
             * @param message RoomGangReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGangReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGangReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGangReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGangReq;

            /**
             * Decodes a RoomGangReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGangReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGangReq;

            /**
             * Verifies a RoomGangReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGangReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGangReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGangReq;

            /**
             * Creates a plain object from a RoomGangReq message. Also converts values to other types if specified.
             * @param message RoomGangReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGangReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGangReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGangReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGangResp. */
        interface IRoomGangResp {

            /** RoomGangResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomGangResp. */
        class RoomGangResp implements IRoomGangResp {

            /**
             * Constructs a new RoomGangResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGangResp);

            /** RoomGangResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomGangResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGangResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomGangResp): simplegoactor.client.RoomGangResp;

            /**
             * Encodes the specified RoomGangResp message. Does not implicitly {@link simplegoactor.client.RoomGangResp.verify|verify} messages.
             * @param message RoomGangResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGangResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGangResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGangResp.verify|verify} messages.
             * @param message RoomGangResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGangResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGangResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGangResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGangResp;

            /**
             * Decodes a RoomGangResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGangResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGangResp;

            /**
             * Verifies a RoomGangResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGangResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGangResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGangResp;

            /**
             * Creates a plain object from a RoomGangResp message. Also converts values to other types if specified.
             * @param message RoomGangResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGangResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGangResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGangResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomHuReq. */
        interface IRoomHuReq {
        }

        /** Represents a RoomHuReq. */
        class RoomHuReq implements IRoomHuReq {

            /**
             * Constructs a new RoomHuReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomHuReq);

            /**
             * Creates a new RoomHuReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomHuReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomHuReq): simplegoactor.client.RoomHuReq;

            /**
             * Encodes the specified RoomHuReq message. Does not implicitly {@link simplegoactor.client.RoomHuReq.verify|verify} messages.
             * @param message RoomHuReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomHuReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomHuReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomHuReq.verify|verify} messages.
             * @param message RoomHuReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomHuReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomHuReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomHuReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomHuReq;

            /**
             * Decodes a RoomHuReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomHuReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomHuReq;

            /**
             * Verifies a RoomHuReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomHuReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomHuReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomHuReq;

            /**
             * Creates a plain object from a RoomHuReq message. Also converts values to other types if specified.
             * @param message RoomHuReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomHuReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomHuReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomHuReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomHuResp. */
        interface IRoomHuResp {

            /** RoomHuResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomHuResp. */
        class RoomHuResp implements IRoomHuResp {

            /**
             * Constructs a new RoomHuResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomHuResp);

            /** RoomHuResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomHuResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomHuResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomHuResp): simplegoactor.client.RoomHuResp;

            /**
             * Encodes the specified RoomHuResp message. Does not implicitly {@link simplegoactor.client.RoomHuResp.verify|verify} messages.
             * @param message RoomHuResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomHuResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomHuResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomHuResp.verify|verify} messages.
             * @param message RoomHuResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomHuResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomHuResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomHuResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomHuResp;

            /**
             * Decodes a RoomHuResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomHuResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomHuResp;

            /**
             * Verifies a RoomHuResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomHuResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomHuResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomHuResp;

            /**
             * Creates a plain object from a RoomHuResp message. Also converts values to other types if specified.
             * @param message RoomHuResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomHuResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomHuResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomHuResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGuoReq. */
        interface IRoomGuoReq {
        }

        /** Represents a RoomGuoReq. */
        class RoomGuoReq implements IRoomGuoReq {

            /**
             * Constructs a new RoomGuoReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGuoReq);

            /**
             * Creates a new RoomGuoReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGuoReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomGuoReq): simplegoactor.client.RoomGuoReq;

            /**
             * Encodes the specified RoomGuoReq message. Does not implicitly {@link simplegoactor.client.RoomGuoReq.verify|verify} messages.
             * @param message RoomGuoReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGuoReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGuoReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGuoReq.verify|verify} messages.
             * @param message RoomGuoReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGuoReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGuoReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGuoReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGuoReq;

            /**
             * Decodes a RoomGuoReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGuoReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGuoReq;

            /**
             * Verifies a RoomGuoReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGuoReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGuoReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGuoReq;

            /**
             * Creates a plain object from a RoomGuoReq message. Also converts values to other types if specified.
             * @param message RoomGuoReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGuoReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGuoReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGuoReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGuoResp. */
        interface IRoomGuoResp {

            /** RoomGuoResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomGuoResp. */
        class RoomGuoResp implements IRoomGuoResp {

            /**
             * Constructs a new RoomGuoResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGuoResp);

            /** RoomGuoResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomGuoResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGuoResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomGuoResp): simplegoactor.client.RoomGuoResp;

            /**
             * Encodes the specified RoomGuoResp message. Does not implicitly {@link simplegoactor.client.RoomGuoResp.verify|verify} messages.
             * @param message RoomGuoResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGuoResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGuoResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGuoResp.verify|verify} messages.
             * @param message RoomGuoResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGuoResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGuoResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGuoResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGuoResp;

            /**
             * Decodes a RoomGuoResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGuoResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGuoResp;

            /**
             * Verifies a RoomGuoResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGuoResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGuoResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGuoResp;

            /**
             * Creates a plain object from a RoomGuoResp message. Also converts values to other types if specified.
             * @param message RoomGuoResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGuoResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGuoResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGuoResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomLeaveReq. */
        interface IRoomLeaveReq {
        }

        /** Represents a RoomLeaveReq. */
        class RoomLeaveReq implements IRoomLeaveReq {

            /**
             * Constructs a new RoomLeaveReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomLeaveReq);

            /**
             * Creates a new RoomLeaveReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomLeaveReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomLeaveReq): simplegoactor.client.RoomLeaveReq;

            /**
             * Encodes the specified RoomLeaveReq message. Does not implicitly {@link simplegoactor.client.RoomLeaveReq.verify|verify} messages.
             * @param message RoomLeaveReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomLeaveReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomLeaveReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomLeaveReq.verify|verify} messages.
             * @param message RoomLeaveReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomLeaveReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomLeaveReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomLeaveReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomLeaveReq;

            /**
             * Decodes a RoomLeaveReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomLeaveReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomLeaveReq;

            /**
             * Verifies a RoomLeaveReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomLeaveReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomLeaveReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomLeaveReq;

            /**
             * Creates a plain object from a RoomLeaveReq message. Also converts values to other types if specified.
             * @param message RoomLeaveReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomLeaveReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomLeaveReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomLeaveReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomLeaveResp. */
        interface IRoomLeaveResp {

            /** RoomLeaveResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomLeaveResp. */
        class RoomLeaveResp implements IRoomLeaveResp {

            /**
             * Constructs a new RoomLeaveResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomLeaveResp);

            /** RoomLeaveResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomLeaveResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomLeaveResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomLeaveResp): simplegoactor.client.RoomLeaveResp;

            /**
             * Encodes the specified RoomLeaveResp message. Does not implicitly {@link simplegoactor.client.RoomLeaveResp.verify|verify} messages.
             * @param message RoomLeaveResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomLeaveResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomLeaveResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomLeaveResp.verify|verify} messages.
             * @param message RoomLeaveResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomLeaveResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomLeaveResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomLeaveResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomLeaveResp;

            /**
             * Decodes a RoomLeaveResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomLeaveResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomLeaveResp;

            /**
             * Verifies a RoomLeaveResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomLeaveResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomLeaveResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomLeaveResp;

            /**
             * Creates a plain object from a RoomLeaveResp message. Also converts values to other types if specified.
             * @param message RoomLeaveResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomLeaveResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomLeaveResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomLeaveResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomDismissReq. */
        interface IRoomDismissReq {
        }

        /** Represents a RoomDismissReq. */
        class RoomDismissReq implements IRoomDismissReq {

            /**
             * Constructs a new RoomDismissReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomDismissReq);

            /**
             * Creates a new RoomDismissReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomDismissReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomDismissReq): simplegoactor.client.RoomDismissReq;

            /**
             * Encodes the specified RoomDismissReq message. Does not implicitly {@link simplegoactor.client.RoomDismissReq.verify|verify} messages.
             * @param message RoomDismissReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomDismissReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomDismissReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomDismissReq.verify|verify} messages.
             * @param message RoomDismissReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomDismissReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomDismissReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomDismissReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomDismissReq;

            /**
             * Decodes a RoomDismissReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomDismissReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomDismissReq;

            /**
             * Verifies a RoomDismissReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomDismissReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomDismissReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomDismissReq;

            /**
             * Creates a plain object from a RoomDismissReq message. Also converts values to other types if specified.
             * @param message RoomDismissReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomDismissReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomDismissReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomDismissReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomDismissResp. */
        interface IRoomDismissResp {

            /** RoomDismissResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomDismissResp. */
        class RoomDismissResp implements IRoomDismissResp {

            /**
             * Constructs a new RoomDismissResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomDismissResp);

            /** RoomDismissResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomDismissResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomDismissResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomDismissResp): simplegoactor.client.RoomDismissResp;

            /**
             * Encodes the specified RoomDismissResp message. Does not implicitly {@link simplegoactor.client.RoomDismissResp.verify|verify} messages.
             * @param message RoomDismissResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomDismissResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomDismissResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomDismissResp.verify|verify} messages.
             * @param message RoomDismissResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomDismissResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomDismissResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomDismissResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomDismissResp;

            /**
             * Decodes a RoomDismissResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomDismissResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomDismissResp;

            /**
             * Verifies a RoomDismissResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomDismissResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomDismissResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomDismissResp;

            /**
             * Creates a plain object from a RoomDismissResp message. Also converts values to other types if specified.
             * @param message RoomDismissResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomDismissResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomDismissResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomDismissResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomDissolveStartReq. */
        interface IRoomDissolveStartReq {
        }

        /** Represents a RoomDissolveStartReq. */
        class RoomDissolveStartReq implements IRoomDissolveStartReq {

            /**
             * Constructs a new RoomDissolveStartReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomDissolveStartReq);

            /**
             * Creates a new RoomDissolveStartReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomDissolveStartReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomDissolveStartReq): simplegoactor.client.RoomDissolveStartReq;

            /**
             * Encodes the specified RoomDissolveStartReq message. Does not implicitly {@link simplegoactor.client.RoomDissolveStartReq.verify|verify} messages.
             * @param message RoomDissolveStartReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomDissolveStartReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomDissolveStartReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomDissolveStartReq.verify|verify} messages.
             * @param message RoomDissolveStartReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomDissolveStartReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomDissolveStartReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomDissolveStartReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomDissolveStartReq;

            /**
             * Decodes a RoomDissolveStartReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomDissolveStartReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomDissolveStartReq;

            /**
             * Verifies a RoomDissolveStartReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomDissolveStartReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomDissolveStartReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomDissolveStartReq;

            /**
             * Creates a plain object from a RoomDissolveStartReq message. Also converts values to other types if specified.
             * @param message RoomDissolveStartReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomDissolveStartReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomDissolveStartReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomDissolveStartReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomDissolveStartResp. */
        interface IRoomDissolveStartResp {

            /** RoomDissolveStartResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomDissolveStartResp. */
        class RoomDissolveStartResp implements IRoomDissolveStartResp {

            /**
             * Constructs a new RoomDissolveStartResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomDissolveStartResp);

            /** RoomDissolveStartResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomDissolveStartResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomDissolveStartResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomDissolveStartResp): simplegoactor.client.RoomDissolveStartResp;

            /**
             * Encodes the specified RoomDissolveStartResp message. Does not implicitly {@link simplegoactor.client.RoomDissolveStartResp.verify|verify} messages.
             * @param message RoomDissolveStartResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomDissolveStartResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomDissolveStartResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomDissolveStartResp.verify|verify} messages.
             * @param message RoomDissolveStartResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomDissolveStartResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomDissolveStartResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomDissolveStartResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomDissolveStartResp;

            /**
             * Decodes a RoomDissolveStartResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomDissolveStartResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomDissolveStartResp;

            /**
             * Verifies a RoomDissolveStartResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomDissolveStartResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomDissolveStartResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomDissolveStartResp;

            /**
             * Creates a plain object from a RoomDissolveStartResp message. Also converts values to other types if specified.
             * @param message RoomDissolveStartResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomDissolveStartResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomDissolveStartResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomDissolveStartResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomDissolveVoteReq. */
        interface IRoomDissolveVoteReq {

            /** RoomDissolveVoteReq agree */
            agree?: (boolean|null);
        }

        /** Represents a RoomDissolveVoteReq. */
        class RoomDissolveVoteReq implements IRoomDissolveVoteReq {

            /**
             * Constructs a new RoomDissolveVoteReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomDissolveVoteReq);

            /** RoomDissolveVoteReq agree. */
            public agree: boolean;

            /**
             * Creates a new RoomDissolveVoteReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomDissolveVoteReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomDissolveVoteReq): simplegoactor.client.RoomDissolveVoteReq;

            /**
             * Encodes the specified RoomDissolveVoteReq message. Does not implicitly {@link simplegoactor.client.RoomDissolveVoteReq.verify|verify} messages.
             * @param message RoomDissolveVoteReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomDissolveVoteReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomDissolveVoteReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomDissolveVoteReq.verify|verify} messages.
             * @param message RoomDissolveVoteReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomDissolveVoteReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomDissolveVoteReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomDissolveVoteReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomDissolveVoteReq;

            /**
             * Decodes a RoomDissolveVoteReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomDissolveVoteReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomDissolveVoteReq;

            /**
             * Verifies a RoomDissolveVoteReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomDissolveVoteReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomDissolveVoteReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomDissolveVoteReq;

            /**
             * Creates a plain object from a RoomDissolveVoteReq message. Also converts values to other types if specified.
             * @param message RoomDissolveVoteReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomDissolveVoteReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomDissolveVoteReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomDissolveVoteReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomDissolveVoteResp. */
        interface IRoomDissolveVoteResp {

            /** RoomDissolveVoteResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomDissolveVoteResp. */
        class RoomDissolveVoteResp implements IRoomDissolveVoteResp {

            /**
             * Constructs a new RoomDissolveVoteResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomDissolveVoteResp);

            /** RoomDissolveVoteResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomDissolveVoteResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomDissolveVoteResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomDissolveVoteResp): simplegoactor.client.RoomDissolveVoteResp;

            /**
             * Encodes the specified RoomDissolveVoteResp message. Does not implicitly {@link simplegoactor.client.RoomDissolveVoteResp.verify|verify} messages.
             * @param message RoomDissolveVoteResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomDissolveVoteResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomDissolveVoteResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomDissolveVoteResp.verify|verify} messages.
             * @param message RoomDissolveVoteResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomDissolveVoteResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomDissolveVoteResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomDissolveVoteResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomDissolveVoteResp;

            /**
             * Decodes a RoomDissolveVoteResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomDissolveVoteResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomDissolveVoteResp;

            /**
             * Verifies a RoomDissolveVoteResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomDissolveVoteResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomDissolveVoteResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomDissolveVoteResp;

            /**
             * Creates a plain object from a RoomDissolveVoteResp message. Also converts values to other types if specified.
             * @param message RoomDissolveVoteResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomDissolveVoteResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomDissolveVoteResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomDissolveVoteResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomAddBotReq. */
        interface IRoomAddBotReq {

            /** RoomAddBotReq fillAll */
            fillAll?: (boolean|null);
        }

        /** Represents a RoomAddBotReq. */
        class RoomAddBotReq implements IRoomAddBotReq {

            /**
             * Constructs a new RoomAddBotReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomAddBotReq);

            /** RoomAddBotReq fillAll. */
            public fillAll: boolean;

            /**
             * Creates a new RoomAddBotReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomAddBotReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomAddBotReq): simplegoactor.client.RoomAddBotReq;

            /**
             * Encodes the specified RoomAddBotReq message. Does not implicitly {@link simplegoactor.client.RoomAddBotReq.verify|verify} messages.
             * @param message RoomAddBotReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomAddBotReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomAddBotReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomAddBotReq.verify|verify} messages.
             * @param message RoomAddBotReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomAddBotReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomAddBotReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomAddBotReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomAddBotReq;

            /**
             * Decodes a RoomAddBotReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomAddBotReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomAddBotReq;

            /**
             * Verifies a RoomAddBotReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomAddBotReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomAddBotReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomAddBotReq;

            /**
             * Creates a plain object from a RoomAddBotReq message. Also converts values to other types if specified.
             * @param message RoomAddBotReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomAddBotReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomAddBotReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomAddBotReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomAddBotResp. */
        interface IRoomAddBotResp {

            /** RoomAddBotResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** RoomAddBotResp addedCount */
            addedCount?: (number|null);
        }

        /** Represents a RoomAddBotResp. */
        class RoomAddBotResp implements IRoomAddBotResp {

            /**
             * Constructs a new RoomAddBotResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomAddBotResp);

            /** RoomAddBotResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** RoomAddBotResp addedCount. */
            public addedCount: number;

            /**
             * Creates a new RoomAddBotResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomAddBotResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomAddBotResp): simplegoactor.client.RoomAddBotResp;

            /**
             * Encodes the specified RoomAddBotResp message. Does not implicitly {@link simplegoactor.client.RoomAddBotResp.verify|verify} messages.
             * @param message RoomAddBotResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomAddBotResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomAddBotResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomAddBotResp.verify|verify} messages.
             * @param message RoomAddBotResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomAddBotResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomAddBotResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomAddBotResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomAddBotResp;

            /**
             * Decodes a RoomAddBotResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomAddBotResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomAddBotResp;

            /**
             * Verifies a RoomAddBotResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomAddBotResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomAddBotResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomAddBotResp;

            /**
             * Creates a plain object from a RoomAddBotResp message. Also converts values to other types if specified.
             * @param message RoomAddBotResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomAddBotResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomAddBotResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomAddBotResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomRemoveBotReq. */
        interface IRoomRemoveBotReq {

            /** RoomRemoveBotReq removeAll */
            removeAll?: (boolean|null);

            /** RoomRemoveBotReq seatIndex */
            seatIndex?: (number|null);
        }

        /** Represents a RoomRemoveBotReq. */
        class RoomRemoveBotReq implements IRoomRemoveBotReq {

            /**
             * Constructs a new RoomRemoveBotReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomRemoveBotReq);

            /** RoomRemoveBotReq removeAll. */
            public removeAll: boolean;

            /** RoomRemoveBotReq seatIndex. */
            public seatIndex: number;

            /**
             * Creates a new RoomRemoveBotReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomRemoveBotReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomRemoveBotReq): simplegoactor.client.RoomRemoveBotReq;

            /**
             * Encodes the specified RoomRemoveBotReq message. Does not implicitly {@link simplegoactor.client.RoomRemoveBotReq.verify|verify} messages.
             * @param message RoomRemoveBotReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomRemoveBotReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomRemoveBotReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomRemoveBotReq.verify|verify} messages.
             * @param message RoomRemoveBotReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomRemoveBotReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomRemoveBotReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomRemoveBotReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomRemoveBotReq;

            /**
             * Decodes a RoomRemoveBotReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomRemoveBotReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomRemoveBotReq;

            /**
             * Verifies a RoomRemoveBotReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomRemoveBotReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomRemoveBotReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomRemoveBotReq;

            /**
             * Creates a plain object from a RoomRemoveBotReq message. Also converts values to other types if specified.
             * @param message RoomRemoveBotReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomRemoveBotReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomRemoveBotReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomRemoveBotReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomRemoveBotResp. */
        interface IRoomRemoveBotResp {

            /** RoomRemoveBotResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** RoomRemoveBotResp removedCount */
            removedCount?: (number|null);
        }

        /** Represents a RoomRemoveBotResp. */
        class RoomRemoveBotResp implements IRoomRemoveBotResp {

            /**
             * Constructs a new RoomRemoveBotResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomRemoveBotResp);

            /** RoomRemoveBotResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** RoomRemoveBotResp removedCount. */
            public removedCount: number;

            /**
             * Creates a new RoomRemoveBotResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomRemoveBotResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomRemoveBotResp): simplegoactor.client.RoomRemoveBotResp;

            /**
             * Encodes the specified RoomRemoveBotResp message. Does not implicitly {@link simplegoactor.client.RoomRemoveBotResp.verify|verify} messages.
             * @param message RoomRemoveBotResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomRemoveBotResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomRemoveBotResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomRemoveBotResp.verify|verify} messages.
             * @param message RoomRemoveBotResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomRemoveBotResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomRemoveBotResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomRemoveBotResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomRemoveBotResp;

            /**
             * Decodes a RoomRemoveBotResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomRemoveBotResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomRemoveBotResp;

            /**
             * Verifies a RoomRemoveBotResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomRemoveBotResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomRemoveBotResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomRemoveBotResp;

            /**
             * Creates a plain object from a RoomRemoveBotResp message. Also converts values to other types if specified.
             * @param message RoomRemoveBotResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomRemoveBotResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomRemoveBotResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomRemoveBotResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomSeatJoinedPush. */
        interface IRoomSeatJoinedPush {

            /** RoomSeatJoinedPush seat */
            seat?: (simplegoactor.client.IRoomSeatInfo|null);
        }

        /** Represents a RoomSeatJoinedPush. */
        class RoomSeatJoinedPush implements IRoomSeatJoinedPush {

            /**
             * Constructs a new RoomSeatJoinedPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomSeatJoinedPush);

            /** RoomSeatJoinedPush seat. */
            public seat?: (simplegoactor.client.IRoomSeatInfo|null);

            /**
             * Creates a new RoomSeatJoinedPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomSeatJoinedPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomSeatJoinedPush): simplegoactor.client.RoomSeatJoinedPush;

            /**
             * Encodes the specified RoomSeatJoinedPush message. Does not implicitly {@link simplegoactor.client.RoomSeatJoinedPush.verify|verify} messages.
             * @param message RoomSeatJoinedPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomSeatJoinedPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomSeatJoinedPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomSeatJoinedPush.verify|verify} messages.
             * @param message RoomSeatJoinedPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomSeatJoinedPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomSeatJoinedPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomSeatJoinedPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomSeatJoinedPush;

            /**
             * Decodes a RoomSeatJoinedPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomSeatJoinedPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomSeatJoinedPush;

            /**
             * Verifies a RoomSeatJoinedPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomSeatJoinedPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomSeatJoinedPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomSeatJoinedPush;

            /**
             * Creates a plain object from a RoomSeatJoinedPush message. Also converts values to other types if specified.
             * @param message RoomSeatJoinedPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomSeatJoinedPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomSeatJoinedPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomSeatJoinedPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomSeatLeftPush. */
        interface IRoomSeatLeftPush {

            /** RoomSeatLeftPush seatIndex */
            seatIndex?: (number|null);

            /** RoomSeatLeftPush playerId */
            playerId?: (number|Long|null);
        }

        /** Represents a RoomSeatLeftPush. */
        class RoomSeatLeftPush implements IRoomSeatLeftPush {

            /**
             * Constructs a new RoomSeatLeftPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomSeatLeftPush);

            /** RoomSeatLeftPush seatIndex. */
            public seatIndex: number;

            /** RoomSeatLeftPush playerId. */
            public playerId: (number|Long);

            /**
             * Creates a new RoomSeatLeftPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomSeatLeftPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomSeatLeftPush): simplegoactor.client.RoomSeatLeftPush;

            /**
             * Encodes the specified RoomSeatLeftPush message. Does not implicitly {@link simplegoactor.client.RoomSeatLeftPush.verify|verify} messages.
             * @param message RoomSeatLeftPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomSeatLeftPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomSeatLeftPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomSeatLeftPush.verify|verify} messages.
             * @param message RoomSeatLeftPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomSeatLeftPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomSeatLeftPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomSeatLeftPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomSeatLeftPush;

            /**
             * Decodes a RoomSeatLeftPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomSeatLeftPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomSeatLeftPush;

            /**
             * Verifies a RoomSeatLeftPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomSeatLeftPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomSeatLeftPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomSeatLeftPush;

            /**
             * Creates a plain object from a RoomSeatLeftPush message. Also converts values to other types if specified.
             * @param message RoomSeatLeftPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomSeatLeftPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomSeatLeftPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomSeatLeftPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomSeatStatePush. */
        interface IRoomSeatStatePush {

            /** RoomSeatStatePush playerId */
            playerId?: (number|Long|null);

            /** RoomSeatStatePush online */
            online?: (boolean|null);
        }

        /** Represents a RoomSeatStatePush. */
        class RoomSeatStatePush implements IRoomSeatStatePush {

            /**
             * Constructs a new RoomSeatStatePush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomSeatStatePush);

            /** RoomSeatStatePush playerId. */
            public playerId: (number|Long);

            /** RoomSeatStatePush online. */
            public online: boolean;

            /**
             * Creates a new RoomSeatStatePush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomSeatStatePush instance
             */
            public static create(properties?: simplegoactor.client.IRoomSeatStatePush): simplegoactor.client.RoomSeatStatePush;

            /**
             * Encodes the specified RoomSeatStatePush message. Does not implicitly {@link simplegoactor.client.RoomSeatStatePush.verify|verify} messages.
             * @param message RoomSeatStatePush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomSeatStatePush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomSeatStatePush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomSeatStatePush.verify|verify} messages.
             * @param message RoomSeatStatePush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomSeatStatePush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomSeatStatePush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomSeatStatePush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomSeatStatePush;

            /**
             * Decodes a RoomSeatStatePush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomSeatStatePush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomSeatStatePush;

            /**
             * Verifies a RoomSeatStatePush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomSeatStatePush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomSeatStatePush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomSeatStatePush;

            /**
             * Creates a plain object from a RoomSeatStatePush message. Also converts values to other types if specified.
             * @param message RoomSeatStatePush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomSeatStatePush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomSeatStatePush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomSeatStatePush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomSeatReadyPush. */
        interface IRoomSeatReadyPush {

            /** RoomSeatReadyPush playerId */
            playerId?: (number|Long|null);

            /** RoomSeatReadyPush ready */
            ready?: (boolean|null);
        }

        /** Represents a RoomSeatReadyPush. */
        class RoomSeatReadyPush implements IRoomSeatReadyPush {

            /**
             * Constructs a new RoomSeatReadyPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomSeatReadyPush);

            /** RoomSeatReadyPush playerId. */
            public playerId: (number|Long);

            /** RoomSeatReadyPush ready. */
            public ready: boolean;

            /**
             * Creates a new RoomSeatReadyPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomSeatReadyPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomSeatReadyPush): simplegoactor.client.RoomSeatReadyPush;

            /**
             * Encodes the specified RoomSeatReadyPush message. Does not implicitly {@link simplegoactor.client.RoomSeatReadyPush.verify|verify} messages.
             * @param message RoomSeatReadyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomSeatReadyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomSeatReadyPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomSeatReadyPush.verify|verify} messages.
             * @param message RoomSeatReadyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomSeatReadyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomSeatReadyPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomSeatReadyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomSeatReadyPush;

            /**
             * Decodes a RoomSeatReadyPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomSeatReadyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomSeatReadyPush;

            /**
             * Verifies a RoomSeatReadyPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomSeatReadyPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomSeatReadyPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomSeatReadyPush;

            /**
             * Creates a plain object from a RoomSeatReadyPush message. Also converts values to other types if specified.
             * @param message RoomSeatReadyPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomSeatReadyPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomSeatReadyPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomSeatReadyPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomDismissedPush. */
        interface IRoomDismissedPush {

            /** RoomDismissedPush roomId */
            roomId?: (string|null);

            /** RoomDismissedPush reason */
            reason?: (string|null);
        }

        /** Represents a RoomDismissedPush. */
        class RoomDismissedPush implements IRoomDismissedPush {

            /**
             * Constructs a new RoomDismissedPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomDismissedPush);

            /** RoomDismissedPush roomId. */
            public roomId: string;

            /** RoomDismissedPush reason. */
            public reason: string;

            /**
             * Creates a new RoomDismissedPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomDismissedPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomDismissedPush): simplegoactor.client.RoomDismissedPush;

            /**
             * Encodes the specified RoomDismissedPush message. Does not implicitly {@link simplegoactor.client.RoomDismissedPush.verify|verify} messages.
             * @param message RoomDismissedPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomDismissedPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomDismissedPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomDismissedPush.verify|verify} messages.
             * @param message RoomDismissedPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomDismissedPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomDismissedPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomDismissedPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomDismissedPush;

            /**
             * Decodes a RoomDismissedPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomDismissedPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomDismissedPush;

            /**
             * Verifies a RoomDismissedPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomDismissedPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomDismissedPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomDismissedPush;

            /**
             * Creates a plain object from a RoomDismissedPush message. Also converts values to other types if specified.
             * @param message RoomDismissedPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomDismissedPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomDismissedPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomDismissedPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGameNumPush. */
        interface IRoomGameNumPush {

            /** RoomGameNumPush numOfGames */
            numOfGames?: (number|null);
        }

        /** Represents a RoomGameNumPush. */
        class RoomGameNumPush implements IRoomGameNumPush {

            /**
             * Constructs a new RoomGameNumPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGameNumPush);

            /** RoomGameNumPush numOfGames. */
            public numOfGames: number;

            /**
             * Creates a new RoomGameNumPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGameNumPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomGameNumPush): simplegoactor.client.RoomGameNumPush;

            /**
             * Encodes the specified RoomGameNumPush message. Does not implicitly {@link simplegoactor.client.RoomGameNumPush.verify|verify} messages.
             * @param message RoomGameNumPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGameNumPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGameNumPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGameNumPush.verify|verify} messages.
             * @param message RoomGameNumPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGameNumPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGameNumPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGameNumPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGameNumPush;

            /**
             * Decodes a RoomGameNumPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGameNumPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGameNumPush;

            /**
             * Verifies a RoomGameNumPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGameNumPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGameNumPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGameNumPush;

            /**
             * Creates a plain object from a RoomGameNumPush message. Also converts values to other types if specified.
             * @param message RoomGameNumPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGameNumPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGameNumPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGameNumPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGameBeginPush. */
        interface IRoomGameBeginPush {

            /** RoomGameBeginPush buttonSeat */
            buttonSeat?: (number|null);
        }

        /** Represents a RoomGameBeginPush. */
        class RoomGameBeginPush implements IRoomGameBeginPush {

            /**
             * Constructs a new RoomGameBeginPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGameBeginPush);

            /** RoomGameBeginPush buttonSeat. */
            public buttonSeat: number;

            /**
             * Creates a new RoomGameBeginPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGameBeginPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomGameBeginPush): simplegoactor.client.RoomGameBeginPush;

            /**
             * Encodes the specified RoomGameBeginPush message. Does not implicitly {@link simplegoactor.client.RoomGameBeginPush.verify|verify} messages.
             * @param message RoomGameBeginPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGameBeginPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGameBeginPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGameBeginPush.verify|verify} messages.
             * @param message RoomGameBeginPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGameBeginPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGameBeginPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGameBeginPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGameBeginPush;

            /**
             * Decodes a RoomGameBeginPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGameBeginPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGameBeginPush;

            /**
             * Verifies a RoomGameBeginPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGameBeginPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGameBeginPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGameBeginPush;

            /**
             * Creates a plain object from a RoomGameBeginPush message. Also converts values to other types if specified.
             * @param message RoomGameBeginPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGameBeginPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGameBeginPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGameBeginPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomHoldsPush. */
        interface IRoomHoldsPush {

            /** RoomHoldsPush holds */
            holds?: (number[]|null);
        }

        /** Represents a RoomHoldsPush. */
        class RoomHoldsPush implements IRoomHoldsPush {

            /**
             * Constructs a new RoomHoldsPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomHoldsPush);

            /** RoomHoldsPush holds. */
            public holds: number[];

            /**
             * Creates a new RoomHoldsPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomHoldsPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomHoldsPush): simplegoactor.client.RoomHoldsPush;

            /**
             * Encodes the specified RoomHoldsPush message. Does not implicitly {@link simplegoactor.client.RoomHoldsPush.verify|verify} messages.
             * @param message RoomHoldsPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomHoldsPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomHoldsPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomHoldsPush.verify|verify} messages.
             * @param message RoomHoldsPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomHoldsPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomHoldsPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomHoldsPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomHoldsPush;

            /**
             * Decodes a RoomHoldsPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomHoldsPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomHoldsPush;

            /**
             * Verifies a RoomHoldsPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomHoldsPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomHoldsPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomHoldsPush;

            /**
             * Creates a plain object from a RoomHoldsPush message. Also converts values to other types if specified.
             * @param message RoomHoldsPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomHoldsPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomHoldsPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomHoldsPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomHuanPaiStartPush. */
        interface IRoomHuanPaiStartPush {

            /** RoomHuanPaiStartPush suggestedTiles */
            suggestedTiles?: (number[]|null);
        }

        /** Represents a RoomHuanPaiStartPush. */
        class RoomHuanPaiStartPush implements IRoomHuanPaiStartPush {

            /**
             * Constructs a new RoomHuanPaiStartPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomHuanPaiStartPush);

            /** RoomHuanPaiStartPush suggestedTiles. */
            public suggestedTiles: number[];

            /**
             * Creates a new RoomHuanPaiStartPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomHuanPaiStartPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomHuanPaiStartPush): simplegoactor.client.RoomHuanPaiStartPush;

            /**
             * Encodes the specified RoomHuanPaiStartPush message. Does not implicitly {@link simplegoactor.client.RoomHuanPaiStartPush.verify|verify} messages.
             * @param message RoomHuanPaiStartPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomHuanPaiStartPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomHuanPaiStartPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomHuanPaiStartPush.verify|verify} messages.
             * @param message RoomHuanPaiStartPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomHuanPaiStartPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomHuanPaiStartPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomHuanPaiStartPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomHuanPaiStartPush;

            /**
             * Decodes a RoomHuanPaiStartPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomHuanPaiStartPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomHuanPaiStartPush;

            /**
             * Verifies a RoomHuanPaiStartPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomHuanPaiStartPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomHuanPaiStartPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomHuanPaiStartPush;

            /**
             * Creates a plain object from a RoomHuanPaiStartPush message. Also converts values to other types if specified.
             * @param message RoomHuanPaiStartPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomHuanPaiStartPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomHuanPaiStartPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomHuanPaiStartPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomHuanPaiNotifyPush. */
        interface IRoomHuanPaiNotifyPush {

            /** RoomHuanPaiNotifyPush seatIndex */
            seatIndex?: (number|null);

            /** RoomHuanPaiNotifyPush huanTiles */
            huanTiles?: (number[]|null);
        }

        /** Represents a RoomHuanPaiNotifyPush. */
        class RoomHuanPaiNotifyPush implements IRoomHuanPaiNotifyPush {

            /**
             * Constructs a new RoomHuanPaiNotifyPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomHuanPaiNotifyPush);

            /** RoomHuanPaiNotifyPush seatIndex. */
            public seatIndex: number;

            /** RoomHuanPaiNotifyPush huanTiles. */
            public huanTiles: number[];

            /**
             * Creates a new RoomHuanPaiNotifyPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomHuanPaiNotifyPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomHuanPaiNotifyPush): simplegoactor.client.RoomHuanPaiNotifyPush;

            /**
             * Encodes the specified RoomHuanPaiNotifyPush message. Does not implicitly {@link simplegoactor.client.RoomHuanPaiNotifyPush.verify|verify} messages.
             * @param message RoomHuanPaiNotifyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomHuanPaiNotifyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomHuanPaiNotifyPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomHuanPaiNotifyPush.verify|verify} messages.
             * @param message RoomHuanPaiNotifyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomHuanPaiNotifyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomHuanPaiNotifyPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomHuanPaiNotifyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomHuanPaiNotifyPush;

            /**
             * Decodes a RoomHuanPaiNotifyPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomHuanPaiNotifyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomHuanPaiNotifyPush;

            /**
             * Verifies a RoomHuanPaiNotifyPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomHuanPaiNotifyPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomHuanPaiNotifyPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomHuanPaiNotifyPush;

            /**
             * Creates a plain object from a RoomHuanPaiNotifyPush message. Also converts values to other types if specified.
             * @param message RoomHuanPaiNotifyPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomHuanPaiNotifyPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomHuanPaiNotifyPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomHuanPaiNotifyPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomHuanPaiOverPush. */
        interface IRoomHuanPaiOverPush {

            /** RoomHuanPaiOverPush method */
            method?: (simplegoactor.client.HuanPaiMethod|null);

            /** RoomHuanPaiOverPush receivedTiles */
            receivedTiles?: (number[]|null);
        }

        /** Represents a RoomHuanPaiOverPush. */
        class RoomHuanPaiOverPush implements IRoomHuanPaiOverPush {

            /**
             * Constructs a new RoomHuanPaiOverPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomHuanPaiOverPush);

            /** RoomHuanPaiOverPush method. */
            public method: simplegoactor.client.HuanPaiMethod;

            /** RoomHuanPaiOverPush receivedTiles. */
            public receivedTiles: number[];

            /**
             * Creates a new RoomHuanPaiOverPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomHuanPaiOverPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomHuanPaiOverPush): simplegoactor.client.RoomHuanPaiOverPush;

            /**
             * Encodes the specified RoomHuanPaiOverPush message. Does not implicitly {@link simplegoactor.client.RoomHuanPaiOverPush.verify|verify} messages.
             * @param message RoomHuanPaiOverPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomHuanPaiOverPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomHuanPaiOverPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomHuanPaiOverPush.verify|verify} messages.
             * @param message RoomHuanPaiOverPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomHuanPaiOverPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomHuanPaiOverPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomHuanPaiOverPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomHuanPaiOverPush;

            /**
             * Decodes a RoomHuanPaiOverPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomHuanPaiOverPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomHuanPaiOverPush;

            /**
             * Verifies a RoomHuanPaiOverPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomHuanPaiOverPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomHuanPaiOverPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomHuanPaiOverPush;

            /**
             * Creates a plain object from a RoomHuanPaiOverPush message. Also converts values to other types if specified.
             * @param message RoomHuanPaiOverPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomHuanPaiOverPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomHuanPaiOverPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomHuanPaiOverPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomDingQueStartPush. */
        interface IRoomDingQueStartPush {

            /** RoomDingQueStartPush suggestedSuit */
            suggestedSuit?: (simplegoactor.client.TileSuit|null);
        }

        /** Represents a RoomDingQueStartPush. */
        class RoomDingQueStartPush implements IRoomDingQueStartPush {

            /**
             * Constructs a new RoomDingQueStartPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomDingQueStartPush);

            /** RoomDingQueStartPush suggestedSuit. */
            public suggestedSuit: simplegoactor.client.TileSuit;

            /**
             * Creates a new RoomDingQueStartPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomDingQueStartPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomDingQueStartPush): simplegoactor.client.RoomDingQueStartPush;

            /**
             * Encodes the specified RoomDingQueStartPush message. Does not implicitly {@link simplegoactor.client.RoomDingQueStartPush.verify|verify} messages.
             * @param message RoomDingQueStartPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomDingQueStartPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomDingQueStartPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomDingQueStartPush.verify|verify} messages.
             * @param message RoomDingQueStartPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomDingQueStartPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomDingQueStartPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomDingQueStartPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomDingQueStartPush;

            /**
             * Decodes a RoomDingQueStartPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomDingQueStartPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomDingQueStartPush;

            /**
             * Verifies a RoomDingQueStartPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomDingQueStartPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomDingQueStartPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomDingQueStartPush;

            /**
             * Creates a plain object from a RoomDingQueStartPush message. Also converts values to other types if specified.
             * @param message RoomDingQueStartPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomDingQueStartPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomDingQueStartPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomDingQueStartPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomDingQueNotifyPush. */
        interface IRoomDingQueNotifyPush {

            /** RoomDingQueNotifyPush playerId */
            playerId?: (number|Long|null);

            /** RoomDingQueNotifyPush seatIndex */
            seatIndex?: (number|null);
        }

        /** Represents a RoomDingQueNotifyPush. */
        class RoomDingQueNotifyPush implements IRoomDingQueNotifyPush {

            /**
             * Constructs a new RoomDingQueNotifyPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomDingQueNotifyPush);

            /** RoomDingQueNotifyPush playerId. */
            public playerId: (number|Long);

            /** RoomDingQueNotifyPush seatIndex. */
            public seatIndex: number;

            /**
             * Creates a new RoomDingQueNotifyPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomDingQueNotifyPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomDingQueNotifyPush): simplegoactor.client.RoomDingQueNotifyPush;

            /**
             * Encodes the specified RoomDingQueNotifyPush message. Does not implicitly {@link simplegoactor.client.RoomDingQueNotifyPush.verify|verify} messages.
             * @param message RoomDingQueNotifyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomDingQueNotifyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomDingQueNotifyPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomDingQueNotifyPush.verify|verify} messages.
             * @param message RoomDingQueNotifyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomDingQueNotifyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomDingQueNotifyPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomDingQueNotifyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomDingQueNotifyPush;

            /**
             * Decodes a RoomDingQueNotifyPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomDingQueNotifyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomDingQueNotifyPush;

            /**
             * Verifies a RoomDingQueNotifyPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomDingQueNotifyPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomDingQueNotifyPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomDingQueNotifyPush;

            /**
             * Creates a plain object from a RoomDingQueNotifyPush message. Also converts values to other types if specified.
             * @param message RoomDingQueNotifyPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomDingQueNotifyPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomDingQueNotifyPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomDingQueNotifyPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomDingQueFinishPush. */
        interface IRoomDingQueFinishPush {

            /** RoomDingQueFinishPush suits */
            suits?: (simplegoactor.client.TileSuit[]|null);
        }

        /** Represents a RoomDingQueFinishPush. */
        class RoomDingQueFinishPush implements IRoomDingQueFinishPush {

            /**
             * Constructs a new RoomDingQueFinishPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomDingQueFinishPush);

            /** RoomDingQueFinishPush suits. */
            public suits: simplegoactor.client.TileSuit[];

            /**
             * Creates a new RoomDingQueFinishPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomDingQueFinishPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomDingQueFinishPush): simplegoactor.client.RoomDingQueFinishPush;

            /**
             * Encodes the specified RoomDingQueFinishPush message. Does not implicitly {@link simplegoactor.client.RoomDingQueFinishPush.verify|verify} messages.
             * @param message RoomDingQueFinishPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomDingQueFinishPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomDingQueFinishPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomDingQueFinishPush.verify|verify} messages.
             * @param message RoomDingQueFinishPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomDingQueFinishPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomDingQueFinishPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomDingQueFinishPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomDingQueFinishPush;

            /**
             * Decodes a RoomDingQueFinishPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomDingQueFinishPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomDingQueFinishPush;

            /**
             * Verifies a RoomDingQueFinishPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomDingQueFinishPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomDingQueFinishPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomDingQueFinishPush;

            /**
             * Creates a plain object from a RoomDingQueFinishPush message. Also converts values to other types if specified.
             * @param message RoomDingQueFinishPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomDingQueFinishPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomDingQueFinishPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomDingQueFinishPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomPlayingPush. */
        interface IRoomPlayingPush {
        }

        /** Represents a RoomPlayingPush. */
        class RoomPlayingPush implements IRoomPlayingPush {

            /**
             * Constructs a new RoomPlayingPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomPlayingPush);

            /**
             * Creates a new RoomPlayingPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomPlayingPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomPlayingPush): simplegoactor.client.RoomPlayingPush;

            /**
             * Encodes the specified RoomPlayingPush message. Does not implicitly {@link simplegoactor.client.RoomPlayingPush.verify|verify} messages.
             * @param message RoomPlayingPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomPlayingPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomPlayingPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomPlayingPush.verify|verify} messages.
             * @param message RoomPlayingPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomPlayingPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomPlayingPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomPlayingPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomPlayingPush;

            /**
             * Decodes a RoomPlayingPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomPlayingPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomPlayingPush;

            /**
             * Verifies a RoomPlayingPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomPlayingPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomPlayingPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomPlayingPush;

            /**
             * Creates a plain object from a RoomPlayingPush message. Also converts values to other types if specified.
             * @param message RoomPlayingPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomPlayingPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomPlayingPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomPlayingPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomMjCountPush. */
        interface IRoomMjCountPush {

            /** RoomMjCountPush remainCount */
            remainCount?: (number|null);
        }

        /** Represents a RoomMjCountPush. */
        class RoomMjCountPush implements IRoomMjCountPush {

            /**
             * Constructs a new RoomMjCountPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomMjCountPush);

            /** RoomMjCountPush remainCount. */
            public remainCount: number;

            /**
             * Creates a new RoomMjCountPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomMjCountPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomMjCountPush): simplegoactor.client.RoomMjCountPush;

            /**
             * Encodes the specified RoomMjCountPush message. Does not implicitly {@link simplegoactor.client.RoomMjCountPush.verify|verify} messages.
             * @param message RoomMjCountPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomMjCountPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomMjCountPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomMjCountPush.verify|verify} messages.
             * @param message RoomMjCountPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomMjCountPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomMjCountPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomMjCountPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomMjCountPush;

            /**
             * Decodes a RoomMjCountPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomMjCountPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomMjCountPush;

            /**
             * Verifies a RoomMjCountPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomMjCountPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomMjCountPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomMjCountPush;

            /**
             * Creates a plain object from a RoomMjCountPush message. Also converts values to other types if specified.
             * @param message RoomMjCountPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomMjCountPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomMjCountPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomMjCountPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomTurnPush. */
        interface IRoomTurnPush {

            /** RoomTurnPush turnPlayerId */
            turnPlayerId?: (number|Long|null);

            /** RoomTurnPush turnSeat */
            turnSeat?: (number|null);

            /** RoomTurnPush countdownSec */
            countdownSec?: (number|null);
        }

        /** Represents a RoomTurnPush. */
        class RoomTurnPush implements IRoomTurnPush {

            /**
             * Constructs a new RoomTurnPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomTurnPush);

            /** RoomTurnPush turnPlayerId. */
            public turnPlayerId: (number|Long);

            /** RoomTurnPush turnSeat. */
            public turnSeat: number;

            /** RoomTurnPush countdownSec. */
            public countdownSec: number;

            /**
             * Creates a new RoomTurnPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomTurnPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomTurnPush): simplegoactor.client.RoomTurnPush;

            /**
             * Encodes the specified RoomTurnPush message. Does not implicitly {@link simplegoactor.client.RoomTurnPush.verify|verify} messages.
             * @param message RoomTurnPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomTurnPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomTurnPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomTurnPush.verify|verify} messages.
             * @param message RoomTurnPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomTurnPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomTurnPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomTurnPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomTurnPush;

            /**
             * Decodes a RoomTurnPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomTurnPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomTurnPush;

            /**
             * Verifies a RoomTurnPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomTurnPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomTurnPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomTurnPush;

            /**
             * Creates a plain object from a RoomTurnPush message. Also converts values to other types if specified.
             * @param message RoomTurnPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomTurnPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomTurnPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomTurnPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomMoPaiPush. */
        interface IRoomMoPaiPush {

            /** RoomMoPaiPush tile */
            tile?: (number|null);
        }

        /** Represents a RoomMoPaiPush. */
        class RoomMoPaiPush implements IRoomMoPaiPush {

            /**
             * Constructs a new RoomMoPaiPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomMoPaiPush);

            /** RoomMoPaiPush tile. */
            public tile: number;

            /**
             * Creates a new RoomMoPaiPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomMoPaiPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomMoPaiPush): simplegoactor.client.RoomMoPaiPush;

            /**
             * Encodes the specified RoomMoPaiPush message. Does not implicitly {@link simplegoactor.client.RoomMoPaiPush.verify|verify} messages.
             * @param message RoomMoPaiPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomMoPaiPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomMoPaiPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomMoPaiPush.verify|verify} messages.
             * @param message RoomMoPaiPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomMoPaiPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomMoPaiPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomMoPaiPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomMoPaiPush;

            /**
             * Decodes a RoomMoPaiPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomMoPaiPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomMoPaiPush;

            /**
             * Verifies a RoomMoPaiPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomMoPaiPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomMoPaiPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomMoPaiPush;

            /**
             * Creates a plain object from a RoomMoPaiPush message. Also converts values to other types if specified.
             * @param message RoomMoPaiPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomMoPaiPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomMoPaiPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomMoPaiPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomChuPaiNotifyPush. */
        interface IRoomChuPaiNotifyPush {

            /** RoomChuPaiNotifyPush playerId */
            playerId?: (number|Long|null);

            /** RoomChuPaiNotifyPush seatIndex */
            seatIndex?: (number|null);

            /** RoomChuPaiNotifyPush tile */
            tile?: (number|null);
        }

        /** Represents a RoomChuPaiNotifyPush. */
        class RoomChuPaiNotifyPush implements IRoomChuPaiNotifyPush {

            /**
             * Constructs a new RoomChuPaiNotifyPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomChuPaiNotifyPush);

            /** RoomChuPaiNotifyPush playerId. */
            public playerId: (number|Long);

            /** RoomChuPaiNotifyPush seatIndex. */
            public seatIndex: number;

            /** RoomChuPaiNotifyPush tile. */
            public tile: number;

            /**
             * Creates a new RoomChuPaiNotifyPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomChuPaiNotifyPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomChuPaiNotifyPush): simplegoactor.client.RoomChuPaiNotifyPush;

            /**
             * Encodes the specified RoomChuPaiNotifyPush message. Does not implicitly {@link simplegoactor.client.RoomChuPaiNotifyPush.verify|verify} messages.
             * @param message RoomChuPaiNotifyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomChuPaiNotifyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomChuPaiNotifyPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomChuPaiNotifyPush.verify|verify} messages.
             * @param message RoomChuPaiNotifyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomChuPaiNotifyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomChuPaiNotifyPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomChuPaiNotifyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomChuPaiNotifyPush;

            /**
             * Decodes a RoomChuPaiNotifyPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomChuPaiNotifyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomChuPaiNotifyPush;

            /**
             * Verifies a RoomChuPaiNotifyPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomChuPaiNotifyPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomChuPaiNotifyPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomChuPaiNotifyPush;

            /**
             * Creates a plain object from a RoomChuPaiNotifyPush message. Also converts values to other types if specified.
             * @param message RoomChuPaiNotifyPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomChuPaiNotifyPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomChuPaiNotifyPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomChuPaiNotifyPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomActionPush. */
        interface IRoomActionPush {

            /** RoomActionPush seatIndex */
            seatIndex?: (number|null);

            /** RoomActionPush targetTile */
            targetTile?: (number|null);

            /** RoomActionPush canPeng */
            canPeng?: (boolean|null);

            /** RoomActionPush canGang */
            canGang?: (boolean|null);

            /** RoomActionPush gangTiles */
            gangTiles?: (number[]|null);

            /** RoomActionPush canHu */
            canHu?: (boolean|null);
        }

        /** Represents a RoomActionPush. */
        class RoomActionPush implements IRoomActionPush {

            /**
             * Constructs a new RoomActionPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomActionPush);

            /** RoomActionPush seatIndex. */
            public seatIndex: number;

            /** RoomActionPush targetTile. */
            public targetTile: number;

            /** RoomActionPush canPeng. */
            public canPeng: boolean;

            /** RoomActionPush canGang. */
            public canGang: boolean;

            /** RoomActionPush gangTiles. */
            public gangTiles: number[];

            /** RoomActionPush canHu. */
            public canHu: boolean;

            /**
             * Creates a new RoomActionPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomActionPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomActionPush): simplegoactor.client.RoomActionPush;

            /**
             * Encodes the specified RoomActionPush message. Does not implicitly {@link simplegoactor.client.RoomActionPush.verify|verify} messages.
             * @param message RoomActionPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomActionPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomActionPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomActionPush.verify|verify} messages.
             * @param message RoomActionPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomActionPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomActionPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomActionPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomActionPush;

            /**
             * Decodes a RoomActionPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomActionPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomActionPush;

            /**
             * Verifies a RoomActionPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomActionPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomActionPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomActionPush;

            /**
             * Creates a plain object from a RoomActionPush message. Also converts values to other types if specified.
             * @param message RoomActionPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomActionPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomActionPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomActionPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomPengNotifyPush. */
        interface IRoomPengNotifyPush {

            /** RoomPengNotifyPush playerId */
            playerId?: (number|Long|null);

            /** RoomPengNotifyPush seatIndex */
            seatIndex?: (number|null);

            /** RoomPengNotifyPush tile */
            tile?: (number|null);
        }

        /** Represents a RoomPengNotifyPush. */
        class RoomPengNotifyPush implements IRoomPengNotifyPush {

            /**
             * Constructs a new RoomPengNotifyPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomPengNotifyPush);

            /** RoomPengNotifyPush playerId. */
            public playerId: (number|Long);

            /** RoomPengNotifyPush seatIndex. */
            public seatIndex: number;

            /** RoomPengNotifyPush tile. */
            public tile: number;

            /**
             * Creates a new RoomPengNotifyPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomPengNotifyPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomPengNotifyPush): simplegoactor.client.RoomPengNotifyPush;

            /**
             * Encodes the specified RoomPengNotifyPush message. Does not implicitly {@link simplegoactor.client.RoomPengNotifyPush.verify|verify} messages.
             * @param message RoomPengNotifyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomPengNotifyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomPengNotifyPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomPengNotifyPush.verify|verify} messages.
             * @param message RoomPengNotifyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomPengNotifyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomPengNotifyPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomPengNotifyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomPengNotifyPush;

            /**
             * Decodes a RoomPengNotifyPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomPengNotifyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomPengNotifyPush;

            /**
             * Verifies a RoomPengNotifyPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomPengNotifyPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomPengNotifyPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomPengNotifyPush;

            /**
             * Creates a plain object from a RoomPengNotifyPush message. Also converts values to other types if specified.
             * @param message RoomPengNotifyPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomPengNotifyPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomPengNotifyPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomPengNotifyPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomHanGangNotifyPush. */
        interface IRoomHanGangNotifyPush {

            /** RoomHanGangNotifyPush seatIndex */
            seatIndex?: (number|null);
        }

        /** Represents a RoomHanGangNotifyPush. */
        class RoomHanGangNotifyPush implements IRoomHanGangNotifyPush {

            /**
             * Constructs a new RoomHanGangNotifyPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomHanGangNotifyPush);

            /** RoomHanGangNotifyPush seatIndex. */
            public seatIndex: number;

            /**
             * Creates a new RoomHanGangNotifyPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomHanGangNotifyPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomHanGangNotifyPush): simplegoactor.client.RoomHanGangNotifyPush;

            /**
             * Encodes the specified RoomHanGangNotifyPush message. Does not implicitly {@link simplegoactor.client.RoomHanGangNotifyPush.verify|verify} messages.
             * @param message RoomHanGangNotifyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomHanGangNotifyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomHanGangNotifyPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomHanGangNotifyPush.verify|verify} messages.
             * @param message RoomHanGangNotifyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomHanGangNotifyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomHanGangNotifyPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomHanGangNotifyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomHanGangNotifyPush;

            /**
             * Decodes a RoomHanGangNotifyPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomHanGangNotifyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomHanGangNotifyPush;

            /**
             * Verifies a RoomHanGangNotifyPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomHanGangNotifyPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomHanGangNotifyPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomHanGangNotifyPush;

            /**
             * Creates a plain object from a RoomHanGangNotifyPush message. Also converts values to other types if specified.
             * @param message RoomHanGangNotifyPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomHanGangNotifyPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomHanGangNotifyPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomHanGangNotifyPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGangNotifyPush. */
        interface IRoomGangNotifyPush {

            /** RoomGangNotifyPush playerId */
            playerId?: (number|Long|null);

            /** RoomGangNotifyPush seatIndex */
            seatIndex?: (number|null);

            /** RoomGangNotifyPush tile */
            tile?: (number|null);

            /** RoomGangNotifyPush gangType */
            gangType?: (simplegoactor.client.GangType|null);
        }

        /** Represents a RoomGangNotifyPush. */
        class RoomGangNotifyPush implements IRoomGangNotifyPush {

            /**
             * Constructs a new RoomGangNotifyPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGangNotifyPush);

            /** RoomGangNotifyPush playerId. */
            public playerId: (number|Long);

            /** RoomGangNotifyPush seatIndex. */
            public seatIndex: number;

            /** RoomGangNotifyPush tile. */
            public tile: number;

            /** RoomGangNotifyPush gangType. */
            public gangType: simplegoactor.client.GangType;

            /**
             * Creates a new RoomGangNotifyPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGangNotifyPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomGangNotifyPush): simplegoactor.client.RoomGangNotifyPush;

            /**
             * Encodes the specified RoomGangNotifyPush message. Does not implicitly {@link simplegoactor.client.RoomGangNotifyPush.verify|verify} messages.
             * @param message RoomGangNotifyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGangNotifyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGangNotifyPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGangNotifyPush.verify|verify} messages.
             * @param message RoomGangNotifyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGangNotifyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGangNotifyPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGangNotifyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGangNotifyPush;

            /**
             * Decodes a RoomGangNotifyPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGangNotifyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGangNotifyPush;

            /**
             * Verifies a RoomGangNotifyPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGangNotifyPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGangNotifyPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGangNotifyPush;

            /**
             * Creates a plain object from a RoomGangNotifyPush message. Also converts values to other types if specified.
             * @param message RoomGangNotifyPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGangNotifyPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGangNotifyPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGangNotifyPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomHuPush. */
        interface IRoomHuPush {

            /** RoomHuPush seatIndex */
            seatIndex?: (number|null);

            /** RoomHuPush huTile */
            huTile?: (number|null);

            /** RoomHuPush isZimo */
            isZimo?: (boolean|null);

            /** RoomHuPush fromSeat */
            fromSeat?: (number|null);
        }

        /** Represents a RoomHuPush. */
        class RoomHuPush implements IRoomHuPush {

            /**
             * Constructs a new RoomHuPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomHuPush);

            /** RoomHuPush seatIndex. */
            public seatIndex: number;

            /** RoomHuPush huTile. */
            public huTile: number;

            /** RoomHuPush isZimo. */
            public isZimo: boolean;

            /** RoomHuPush fromSeat. */
            public fromSeat: number;

            /**
             * Creates a new RoomHuPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomHuPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomHuPush): simplegoactor.client.RoomHuPush;

            /**
             * Encodes the specified RoomHuPush message. Does not implicitly {@link simplegoactor.client.RoomHuPush.verify|verify} messages.
             * @param message RoomHuPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomHuPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomHuPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomHuPush.verify|verify} messages.
             * @param message RoomHuPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomHuPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomHuPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomHuPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomHuPush;

            /**
             * Decodes a RoomHuPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomHuPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomHuPush;

            /**
             * Verifies a RoomHuPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomHuPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomHuPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomHuPush;

            /**
             * Creates a plain object from a RoomHuPush message. Also converts values to other types if specified.
             * @param message RoomHuPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomHuPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomHuPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomHuPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGuoNotifyPush. */
        interface IRoomGuoNotifyPush {

            /** RoomGuoNotifyPush playerId */
            playerId?: (number|Long|null);

            /** RoomGuoNotifyPush seatIndex */
            seatIndex?: (number|null);

            /** RoomGuoNotifyPush tile */
            tile?: (number|null);
        }

        /** Represents a RoomGuoNotifyPush. */
        class RoomGuoNotifyPush implements IRoomGuoNotifyPush {

            /**
             * Constructs a new RoomGuoNotifyPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGuoNotifyPush);

            /** RoomGuoNotifyPush playerId. */
            public playerId: (number|Long);

            /** RoomGuoNotifyPush seatIndex. */
            public seatIndex: number;

            /** RoomGuoNotifyPush tile. */
            public tile: number;

            /**
             * Creates a new RoomGuoNotifyPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGuoNotifyPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomGuoNotifyPush): simplegoactor.client.RoomGuoNotifyPush;

            /**
             * Encodes the specified RoomGuoNotifyPush message. Does not implicitly {@link simplegoactor.client.RoomGuoNotifyPush.verify|verify} messages.
             * @param message RoomGuoNotifyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGuoNotifyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGuoNotifyPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGuoNotifyPush.verify|verify} messages.
             * @param message RoomGuoNotifyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGuoNotifyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGuoNotifyPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGuoNotifyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGuoNotifyPush;

            /**
             * Decodes a RoomGuoNotifyPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGuoNotifyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGuoNotifyPush;

            /**
             * Verifies a RoomGuoNotifyPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGuoNotifyPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGuoNotifyPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGuoNotifyPush;

            /**
             * Creates a plain object from a RoomGuoNotifyPush message. Also converts values to other types if specified.
             * @param message RoomGuoNotifyPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGuoNotifyPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGuoNotifyPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGuoNotifyPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGuoResultPush. */
        interface IRoomGuoResultPush {
        }

        /** Represents a RoomGuoResultPush. */
        class RoomGuoResultPush implements IRoomGuoResultPush {

            /**
             * Constructs a new RoomGuoResultPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGuoResultPush);

            /**
             * Creates a new RoomGuoResultPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGuoResultPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomGuoResultPush): simplegoactor.client.RoomGuoResultPush;

            /**
             * Encodes the specified RoomGuoResultPush message. Does not implicitly {@link simplegoactor.client.RoomGuoResultPush.verify|verify} messages.
             * @param message RoomGuoResultPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGuoResultPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGuoResultPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGuoResultPush.verify|verify} messages.
             * @param message RoomGuoResultPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGuoResultPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGuoResultPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGuoResultPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGuoResultPush;

            /**
             * Decodes a RoomGuoResultPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGuoResultPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGuoResultPush;

            /**
             * Verifies a RoomGuoResultPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGuoResultPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGuoResultPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGuoResultPush;

            /**
             * Creates a plain object from a RoomGuoResultPush message. Also converts values to other types if specified.
             * @param message RoomGuoResultPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGuoResultPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGuoResultPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGuoResultPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGuoHuPush. */
        interface IRoomGuoHuPush {

            /** RoomGuoHuPush message */
            message?: (string|null);
        }

        /** Represents a RoomGuoHuPush. */
        class RoomGuoHuPush implements IRoomGuoHuPush {

            /**
             * Constructs a new RoomGuoHuPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGuoHuPush);

            /** RoomGuoHuPush message. */
            public message: string;

            /**
             * Creates a new RoomGuoHuPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGuoHuPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomGuoHuPush): simplegoactor.client.RoomGuoHuPush;

            /**
             * Encodes the specified RoomGuoHuPush message. Does not implicitly {@link simplegoactor.client.RoomGuoHuPush.verify|verify} messages.
             * @param message RoomGuoHuPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGuoHuPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGuoHuPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGuoHuPush.verify|verify} messages.
             * @param message RoomGuoHuPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGuoHuPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGuoHuPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGuoHuPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGuoHuPush;

            /**
             * Decodes a RoomGuoHuPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGuoHuPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGuoHuPush;

            /**
             * Verifies a RoomGuoHuPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGuoHuPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGuoHuPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGuoHuPush;

            /**
             * Creates a plain object from a RoomGuoHuPush message. Also converts values to other types if specified.
             * @param message RoomGuoHuPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGuoHuPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGuoHuPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGuoHuPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoundActionItem. */
        interface IRoundActionItem {

            /** RoundActionItem actionType */
            actionType?: (simplegoactor.client.RoundActionType|null);

            /** RoundActionItem targets */
            targets?: (number[]|null);

            /** RoundActionItem score */
            score?: (number|null);
        }

        /** Represents a RoundActionItem. */
        class RoundActionItem implements IRoundActionItem {

            /**
             * Constructs a new RoundActionItem.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoundActionItem);

            /** RoundActionItem actionType. */
            public actionType: simplegoactor.client.RoundActionType;

            /** RoundActionItem targets. */
            public targets: number[];

            /** RoundActionItem score. */
            public score: number;

            /**
             * Creates a new RoundActionItem instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoundActionItem instance
             */
            public static create(properties?: simplegoactor.client.IRoundActionItem): simplegoactor.client.RoundActionItem;

            /**
             * Encodes the specified RoundActionItem message. Does not implicitly {@link simplegoactor.client.RoundActionItem.verify|verify} messages.
             * @param message RoundActionItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoundActionItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoundActionItem message, length delimited. Does not implicitly {@link simplegoactor.client.RoundActionItem.verify|verify} messages.
             * @param message RoundActionItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoundActionItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoundActionItem message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoundActionItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoundActionItem;

            /**
             * Decodes a RoundActionItem message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoundActionItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoundActionItem;

            /**
             * Verifies a RoundActionItem message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoundActionItem message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoundActionItem
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoundActionItem;

            /**
             * Creates a plain object from a RoundActionItem message. Also converts values to other types if specified.
             * @param message RoundActionItem
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoundActionItem, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoundActionItem to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoundActionItem
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a HuDetailInfo. */
        interface IHuDetailInfo {

            /** HuDetailInfo tile */
            tile?: (number|null);

            /** HuDetailInfo isHuPai */
            isHuPai?: (boolean|null);

            /** HuDetailInfo isZimo */
            isZimo?: (boolean|null);

            /** HuDetailInfo targetSeat */
            targetSeat?: (number|null);

            /** HuDetailInfo pattern */
            pattern?: (simplegoactor.client.HuPattern|null);

            /** HuDetailInfo actionType */
            actionType?: (simplegoactor.client.RoundActionType|null);

            /** HuDetailInfo fan */
            fan?: (number|null);

            /** HuDetailInfo numOfGen */
            numOfGen?: (number|null);

            /** HuDetailInfo isHaiDiHu */
            isHaiDiHu?: (boolean|null);

            /** HuDetailInfo isTianHu */
            isTianHu?: (boolean|null);

            /** HuDetailInfo isDiHu */
            isDiHu?: (boolean|null);
        }

        /** Represents a HuDetailInfo. */
        class HuDetailInfo implements IHuDetailInfo {

            /**
             * Constructs a new HuDetailInfo.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IHuDetailInfo);

            /** HuDetailInfo tile. */
            public tile: number;

            /** HuDetailInfo isHuPai. */
            public isHuPai: boolean;

            /** HuDetailInfo isZimo. */
            public isZimo: boolean;

            /** HuDetailInfo targetSeat. */
            public targetSeat: number;

            /** HuDetailInfo pattern. */
            public pattern: simplegoactor.client.HuPattern;

            /** HuDetailInfo actionType. */
            public actionType: simplegoactor.client.RoundActionType;

            /** HuDetailInfo fan. */
            public fan: number;

            /** HuDetailInfo numOfGen. */
            public numOfGen: number;

            /** HuDetailInfo isHaiDiHu. */
            public isHaiDiHu: boolean;

            /** HuDetailInfo isTianHu. */
            public isTianHu: boolean;

            /** HuDetailInfo isDiHu. */
            public isDiHu: boolean;

            /**
             * Creates a new HuDetailInfo instance using the specified properties.
             * @param [properties] Properties to set
             * @returns HuDetailInfo instance
             */
            public static create(properties?: simplegoactor.client.IHuDetailInfo): simplegoactor.client.HuDetailInfo;

            /**
             * Encodes the specified HuDetailInfo message. Does not implicitly {@link simplegoactor.client.HuDetailInfo.verify|verify} messages.
             * @param message HuDetailInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IHuDetailInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified HuDetailInfo message, length delimited. Does not implicitly {@link simplegoactor.client.HuDetailInfo.verify|verify} messages.
             * @param message HuDetailInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IHuDetailInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a HuDetailInfo message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns HuDetailInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.HuDetailInfo;

            /**
             * Decodes a HuDetailInfo message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns HuDetailInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.HuDetailInfo;

            /**
             * Verifies a HuDetailInfo message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a HuDetailInfo message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns HuDetailInfo
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.HuDetailInfo;

            /**
             * Creates a plain object from a HuDetailInfo message. Also converts values to other types if specified.
             * @param message HuDetailInfo
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.HuDetailInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this HuDetailInfo to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for HuDetailInfo
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoundSeatResult. */
        interface IRoundSeatResult {

            /** RoundSeatResult seatIndex */
            seatIndex?: (number|null);

            /** RoundSeatResult playerId */
            playerId?: (number|Long|null);

            /** RoundSeatResult nickname */
            nickname?: (string|null);

            /** RoundSeatResult holds */
            holds?: (number[]|null);

            /** RoundSeatResult pengs */
            pengs?: (number[]|null);

            /** RoundSeatResult anGangs */
            anGangs?: (number[]|null);

            /** RoundSeatResult dianGangs */
            dianGangs?: (number[]|null);

            /** RoundSeatResult wanGangs */
            wanGangs?: (number[]|null);

            /** RoundSeatResult score */
            score?: (number|null);

            /** RoundSeatResult totalScore */
            totalScore?: (number|null);

            /** RoundSeatResult hued */
            hued?: (boolean|null);

            /** RoundSeatResult pattern */
            pattern?: (simplegoactor.client.HuPattern|null);

            /** RoundSeatResult fan */
            fan?: (number|null);

            /** RoundSeatResult numOfGen */
            numOfGen?: (number|null);

            /** RoundSeatResult isQingYiSe */
            isQingYiSe?: (boolean|null);

            /** RoundSeatResult isMenQing */
            isMenQing?: (boolean|null);

            /** RoundSeatResult isZhongZhang */
            isZhongZhang?: (boolean|null);

            /** RoundSeatResult isJinGouHu */
            isJinGouHu?: (boolean|null);

            /** RoundSeatResult isHaiDiHu */
            isHaiDiHu?: (boolean|null);

            /** RoundSeatResult isTianHu */
            isTianHu?: (boolean|null);

            /** RoundSeatResult isDiHu */
            isDiHu?: (boolean|null);

            /** RoundSeatResult isGangHu */
            isGangHu?: (boolean|null);

            /** RoundSeatResult isQiangGang */
            isQiangGang?: (boolean|null);

            /** RoundSeatResult actions */
            actions?: (simplegoactor.client.IRoundActionItem[]|null);

            /** RoundSeatResult huInfoList */
            huInfoList?: (simplegoactor.client.IHuDetailInfo[]|null);
        }

        /** Represents a RoundSeatResult. */
        class RoundSeatResult implements IRoundSeatResult {

            /**
             * Constructs a new RoundSeatResult.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoundSeatResult);

            /** RoundSeatResult seatIndex. */
            public seatIndex: number;

            /** RoundSeatResult playerId. */
            public playerId: (number|Long);

            /** RoundSeatResult nickname. */
            public nickname: string;

            /** RoundSeatResult holds. */
            public holds: number[];

            /** RoundSeatResult pengs. */
            public pengs: number[];

            /** RoundSeatResult anGangs. */
            public anGangs: number[];

            /** RoundSeatResult dianGangs. */
            public dianGangs: number[];

            /** RoundSeatResult wanGangs. */
            public wanGangs: number[];

            /** RoundSeatResult score. */
            public score: number;

            /** RoundSeatResult totalScore. */
            public totalScore: number;

            /** RoundSeatResult hued. */
            public hued: boolean;

            /** RoundSeatResult pattern. */
            public pattern: simplegoactor.client.HuPattern;

            /** RoundSeatResult fan. */
            public fan: number;

            /** RoundSeatResult numOfGen. */
            public numOfGen: number;

            /** RoundSeatResult isQingYiSe. */
            public isQingYiSe: boolean;

            /** RoundSeatResult isMenQing. */
            public isMenQing: boolean;

            /** RoundSeatResult isZhongZhang. */
            public isZhongZhang: boolean;

            /** RoundSeatResult isJinGouHu. */
            public isJinGouHu: boolean;

            /** RoundSeatResult isHaiDiHu. */
            public isHaiDiHu: boolean;

            /** RoundSeatResult isTianHu. */
            public isTianHu: boolean;

            /** RoundSeatResult isDiHu. */
            public isDiHu: boolean;

            /** RoundSeatResult isGangHu. */
            public isGangHu: boolean;

            /** RoundSeatResult isQiangGang. */
            public isQiangGang: boolean;

            /** RoundSeatResult actions. */
            public actions: simplegoactor.client.IRoundActionItem[];

            /** RoundSeatResult huInfoList. */
            public huInfoList: simplegoactor.client.IHuDetailInfo[];

            /**
             * Creates a new RoundSeatResult instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoundSeatResult instance
             */
            public static create(properties?: simplegoactor.client.IRoundSeatResult): simplegoactor.client.RoundSeatResult;

            /**
             * Encodes the specified RoundSeatResult message. Does not implicitly {@link simplegoactor.client.RoundSeatResult.verify|verify} messages.
             * @param message RoundSeatResult message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoundSeatResult, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoundSeatResult message, length delimited. Does not implicitly {@link simplegoactor.client.RoundSeatResult.verify|verify} messages.
             * @param message RoundSeatResult message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoundSeatResult, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoundSeatResult message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoundSeatResult
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoundSeatResult;

            /**
             * Decodes a RoundSeatResult message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoundSeatResult
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoundSeatResult;

            /**
             * Verifies a RoundSeatResult message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoundSeatResult message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoundSeatResult
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoundSeatResult;

            /**
             * Creates a plain object from a RoundSeatResult message. Also converts values to other types if specified.
             * @param message RoundSeatResult
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoundSeatResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoundSeatResult to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoundSeatResult
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomFinalSeatStat. */
        interface IRoomFinalSeatStat {

            /** RoomFinalSeatStat seatIndex */
            seatIndex?: (number|null);

            /** RoomFinalSeatStat playerId */
            playerId?: (number|Long|null);

            /** RoomFinalSeatStat nickname */
            nickname?: (string|null);

            /** RoomFinalSeatStat totalScore */
            totalScore?: (number|null);

            /** RoomFinalSeatStat numZimo */
            numZimo?: (number|null);

            /** RoomFinalSeatStat numJiePao */
            numJiePao?: (number|null);

            /** RoomFinalSeatStat numDianPao */
            numDianPao?: (number|null);

            /** RoomFinalSeatStat numAnGang */
            numAnGang?: (number|null);

            /** RoomFinalSeatStat numMingGang */
            numMingGang?: (number|null);

            /** RoomFinalSeatStat numChaJiao */
            numChaJiao?: (number|null);
        }

        /** Represents a RoomFinalSeatStat. */
        class RoomFinalSeatStat implements IRoomFinalSeatStat {

            /**
             * Constructs a new RoomFinalSeatStat.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomFinalSeatStat);

            /** RoomFinalSeatStat seatIndex. */
            public seatIndex: number;

            /** RoomFinalSeatStat playerId. */
            public playerId: (number|Long);

            /** RoomFinalSeatStat nickname. */
            public nickname: string;

            /** RoomFinalSeatStat totalScore. */
            public totalScore: number;

            /** RoomFinalSeatStat numZimo. */
            public numZimo: number;

            /** RoomFinalSeatStat numJiePao. */
            public numJiePao: number;

            /** RoomFinalSeatStat numDianPao. */
            public numDianPao: number;

            /** RoomFinalSeatStat numAnGang. */
            public numAnGang: number;

            /** RoomFinalSeatStat numMingGang. */
            public numMingGang: number;

            /** RoomFinalSeatStat numChaJiao. */
            public numChaJiao: number;

            /**
             * Creates a new RoomFinalSeatStat instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomFinalSeatStat instance
             */
            public static create(properties?: simplegoactor.client.IRoomFinalSeatStat): simplegoactor.client.RoomFinalSeatStat;

            /**
             * Encodes the specified RoomFinalSeatStat message. Does not implicitly {@link simplegoactor.client.RoomFinalSeatStat.verify|verify} messages.
             * @param message RoomFinalSeatStat message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomFinalSeatStat, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomFinalSeatStat message, length delimited. Does not implicitly {@link simplegoactor.client.RoomFinalSeatStat.verify|verify} messages.
             * @param message RoomFinalSeatStat message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomFinalSeatStat, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomFinalSeatStat message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomFinalSeatStat
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomFinalSeatStat;

            /**
             * Decodes a RoomFinalSeatStat message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomFinalSeatStat
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomFinalSeatStat;

            /**
             * Verifies a RoomFinalSeatStat message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomFinalSeatStat message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomFinalSeatStat
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomFinalSeatStat;

            /**
             * Creates a plain object from a RoomFinalSeatStat message. Also converts values to other types if specified.
             * @param message RoomFinalSeatStat
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomFinalSeatStat, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomFinalSeatStat to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomFinalSeatStat
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomRoundOverPush. */
        interface IRoomRoundOverPush {

            /** RoomRoundOverPush isRoomOver */
            isRoomOver?: (boolean|null);

            /** RoomRoundOverPush forceEnd */
            forceEnd?: (boolean|null);

            /** RoomRoundOverPush results */
            results?: (simplegoactor.client.IRoundSeatResult[]|null);

            /** RoomRoundOverPush finalStats */
            finalStats?: (simplegoactor.client.IRoomFinalSeatStat[]|null);
        }

        /** Represents a RoomRoundOverPush. */
        class RoomRoundOverPush implements IRoomRoundOverPush {

            /**
             * Constructs a new RoomRoundOverPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomRoundOverPush);

            /** RoomRoundOverPush isRoomOver. */
            public isRoomOver: boolean;

            /** RoomRoundOverPush forceEnd. */
            public forceEnd: boolean;

            /** RoomRoundOverPush results. */
            public results: simplegoactor.client.IRoundSeatResult[];

            /** RoomRoundOverPush finalStats. */
            public finalStats: simplegoactor.client.IRoomFinalSeatStat[];

            /**
             * Creates a new RoomRoundOverPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomRoundOverPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomRoundOverPush): simplegoactor.client.RoomRoundOverPush;

            /**
             * Encodes the specified RoomRoundOverPush message. Does not implicitly {@link simplegoactor.client.RoomRoundOverPush.verify|verify} messages.
             * @param message RoomRoundOverPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomRoundOverPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomRoundOverPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomRoundOverPush.verify|verify} messages.
             * @param message RoomRoundOverPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomRoundOverPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomRoundOverPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomRoundOverPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomRoundOverPush;

            /**
             * Decodes a RoomRoundOverPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomRoundOverPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomRoundOverPush;

            /**
             * Verifies a RoomRoundOverPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomRoundOverPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomRoundOverPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomRoundOverPush;

            /**
             * Creates a plain object from a RoomRoundOverPush message. Also converts values to other types if specified.
             * @param message RoomRoundOverPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomRoundOverPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomRoundOverPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomRoundOverPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a SyncSeatState. */
        interface ISyncSeatState {

            /** SyncSeatState seatIndex */
            seatIndex?: (number|null);

            /** SyncSeatState holdsCount */
            holdsCount?: (number|null);

            /** SyncSeatState holds */
            holds?: (number[]|null);

            /** SyncSeatState folds */
            folds?: (number[]|null);

            /** SyncSeatState pengs */
            pengs?: (number[]|null);

            /** SyncSeatState anGangs */
            anGangs?: (number[]|null);

            /** SyncSeatState dianGangs */
            dianGangs?: (number[]|null);

            /** SyncSeatState wanGangs */
            wanGangs?: (number[]|null);

            /** SyncSeatState dingQueSuit */
            dingQueSuit?: (simplegoactor.client.TileSuit|null);

            /** SyncSeatState hued */
            hued?: (boolean|null);

            /** SyncSeatState isZimo */
            isZimo?: (boolean|null);

            /** SyncSeatState huInfoList */
            huInfoList?: (simplegoactor.client.IHuDetailInfo[]|null);

            /** SyncSeatState huanPaiDone */
            huanPaiDone?: (boolean|null);

            /** SyncSeatState huanTiles */
            huanTiles?: (number[]|null);
        }

        /** Represents a SyncSeatState. */
        class SyncSeatState implements ISyncSeatState {

            /**
             * Constructs a new SyncSeatState.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.ISyncSeatState);

            /** SyncSeatState seatIndex. */
            public seatIndex: number;

            /** SyncSeatState holdsCount. */
            public holdsCount: number;

            /** SyncSeatState holds. */
            public holds: number[];

            /** SyncSeatState folds. */
            public folds: number[];

            /** SyncSeatState pengs. */
            public pengs: number[];

            /** SyncSeatState anGangs. */
            public anGangs: number[];

            /** SyncSeatState dianGangs. */
            public dianGangs: number[];

            /** SyncSeatState wanGangs. */
            public wanGangs: number[];

            /** SyncSeatState dingQueSuit. */
            public dingQueSuit: simplegoactor.client.TileSuit;

            /** SyncSeatState hued. */
            public hued: boolean;

            /** SyncSeatState isZimo. */
            public isZimo: boolean;

            /** SyncSeatState huInfoList. */
            public huInfoList: simplegoactor.client.IHuDetailInfo[];

            /** SyncSeatState huanPaiDone. */
            public huanPaiDone: boolean;

            /** SyncSeatState huanTiles. */
            public huanTiles: number[];

            /**
             * Creates a new SyncSeatState instance using the specified properties.
             * @param [properties] Properties to set
             * @returns SyncSeatState instance
             */
            public static create(properties?: simplegoactor.client.ISyncSeatState): simplegoactor.client.SyncSeatState;

            /**
             * Encodes the specified SyncSeatState message. Does not implicitly {@link simplegoactor.client.SyncSeatState.verify|verify} messages.
             * @param message SyncSeatState message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.ISyncSeatState, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified SyncSeatState message, length delimited. Does not implicitly {@link simplegoactor.client.SyncSeatState.verify|verify} messages.
             * @param message SyncSeatState message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.ISyncSeatState, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a SyncSeatState message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns SyncSeatState
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.SyncSeatState;

            /**
             * Decodes a SyncSeatState message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns SyncSeatState
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.SyncSeatState;

            /**
             * Verifies a SyncSeatState message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a SyncSeatState message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns SyncSeatState
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.SyncSeatState;

            /**
             * Creates a plain object from a SyncSeatState message. Also converts values to other types if specified.
             * @param message SyncSeatState
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.SyncSeatState, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this SyncSeatState to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for SyncSeatState
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGameSyncPush. */
        interface IRoomGameSyncPush {

            /** RoomGameSyncPush phase */
            phase?: (simplegoactor.client.RoomPhase|null);

            /** RoomGameSyncPush remainMjCount */
            remainMjCount?: (number|null);

            /** RoomGameSyncPush buttonSeat */
            buttonSeat?: (number|null);

            /** RoomGameSyncPush turnSeat */
            turnSeat?: (number|null);

            /** RoomGameSyncPush lastChuPai */
            lastChuPai?: (number|null);

            /** RoomGameSyncPush lastChuSeat */
            lastChuSeat?: (number|null);

            /** RoomGameSyncPush huanPaiMethod */
            huanPaiMethod?: (simplegoactor.client.HuanPaiMethod|null);

            /** RoomGameSyncPush seats */
            seats?: (simplegoactor.client.ISyncSeatState[]|null);

            /** RoomGameSyncPush pendingAction */
            pendingAction?: (simplegoactor.client.IRoomActionPush|null);

            /** RoomGameSyncPush dissolveNotice */
            dissolveNotice?: (simplegoactor.client.IRoomDissolveNoticePush|null);
        }

        /** Represents a RoomGameSyncPush. */
        class RoomGameSyncPush implements IRoomGameSyncPush {

            /**
             * Constructs a new RoomGameSyncPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGameSyncPush);

            /** RoomGameSyncPush phase. */
            public phase: simplegoactor.client.RoomPhase;

            /** RoomGameSyncPush remainMjCount. */
            public remainMjCount: number;

            /** RoomGameSyncPush buttonSeat. */
            public buttonSeat: number;

            /** RoomGameSyncPush turnSeat. */
            public turnSeat: number;

            /** RoomGameSyncPush lastChuPai. */
            public lastChuPai: number;

            /** RoomGameSyncPush lastChuSeat. */
            public lastChuSeat: number;

            /** RoomGameSyncPush huanPaiMethod. */
            public huanPaiMethod: simplegoactor.client.HuanPaiMethod;

            /** RoomGameSyncPush seats. */
            public seats: simplegoactor.client.ISyncSeatState[];

            /** RoomGameSyncPush pendingAction. */
            public pendingAction?: (simplegoactor.client.IRoomActionPush|null);

            /** RoomGameSyncPush dissolveNotice. */
            public dissolveNotice?: (simplegoactor.client.IRoomDissolveNoticePush|null);

            /**
             * Creates a new RoomGameSyncPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGameSyncPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomGameSyncPush): simplegoactor.client.RoomGameSyncPush;

            /**
             * Encodes the specified RoomGameSyncPush message. Does not implicitly {@link simplegoactor.client.RoomGameSyncPush.verify|verify} messages.
             * @param message RoomGameSyncPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGameSyncPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGameSyncPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGameSyncPush.verify|verify} messages.
             * @param message RoomGameSyncPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGameSyncPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGameSyncPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGameSyncPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGameSyncPush;

            /**
             * Decodes a RoomGameSyncPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGameSyncPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGameSyncPush;

            /**
             * Verifies a RoomGameSyncPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGameSyncPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGameSyncPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGameSyncPush;

            /**
             * Creates a plain object from a RoomGameSyncPush message. Also converts values to other types if specified.
             * @param message RoomGameSyncPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGameSyncPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGameSyncPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGameSyncPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomDissolveNoticePush. */
        interface IRoomDissolveNoticePush {

            /** RoomDissolveNoticePush remainSec */
            remainSec?: (number|null);

            /** RoomDissolveNoticePush initiatorSeat */
            initiatorSeat?: (number|null);

            /** RoomDissolveNoticePush states */
            states?: (boolean[]|null);
        }

        /** Represents a RoomDissolveNoticePush. */
        class RoomDissolveNoticePush implements IRoomDissolveNoticePush {

            /**
             * Constructs a new RoomDissolveNoticePush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomDissolveNoticePush);

            /** RoomDissolveNoticePush remainSec. */
            public remainSec: number;

            /** RoomDissolveNoticePush initiatorSeat. */
            public initiatorSeat: number;

            /** RoomDissolveNoticePush states. */
            public states: boolean[];

            /**
             * Creates a new RoomDissolveNoticePush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomDissolveNoticePush instance
             */
            public static create(properties?: simplegoactor.client.IRoomDissolveNoticePush): simplegoactor.client.RoomDissolveNoticePush;

            /**
             * Encodes the specified RoomDissolveNoticePush message. Does not implicitly {@link simplegoactor.client.RoomDissolveNoticePush.verify|verify} messages.
             * @param message RoomDissolveNoticePush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomDissolveNoticePush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomDissolveNoticePush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomDissolveNoticePush.verify|verify} messages.
             * @param message RoomDissolveNoticePush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomDissolveNoticePush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomDissolveNoticePush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomDissolveNoticePush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomDissolveNoticePush;

            /**
             * Decodes a RoomDissolveNoticePush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomDissolveNoticePush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomDissolveNoticePush;

            /**
             * Verifies a RoomDissolveNoticePush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomDissolveNoticePush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomDissolveNoticePush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomDissolveNoticePush;

            /**
             * Creates a plain object from a RoomDissolveNoticePush message. Also converts values to other types if specified.
             * @param message RoomDissolveNoticePush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomDissolveNoticePush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomDissolveNoticePush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomDissolveNoticePush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomDissolveCancelPush. */
        interface IRoomDissolveCancelPush {

            /** RoomDissolveCancelPush rejectSeat */
            rejectSeat?: (number|null);
        }

        /** Represents a RoomDissolveCancelPush. */
        class RoomDissolveCancelPush implements IRoomDissolveCancelPush {

            /**
             * Constructs a new RoomDissolveCancelPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomDissolveCancelPush);

            /** RoomDissolveCancelPush rejectSeat. */
            public rejectSeat: number;

            /**
             * Creates a new RoomDissolveCancelPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomDissolveCancelPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomDissolveCancelPush): simplegoactor.client.RoomDissolveCancelPush;

            /**
             * Encodes the specified RoomDissolveCancelPush message. Does not implicitly {@link simplegoactor.client.RoomDissolveCancelPush.verify|verify} messages.
             * @param message RoomDissolveCancelPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomDissolveCancelPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomDissolveCancelPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomDissolveCancelPush.verify|verify} messages.
             * @param message RoomDissolveCancelPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomDissolveCancelPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomDissolveCancelPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomDissolveCancelPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomDissolveCancelPush;

            /**
             * Decodes a RoomDissolveCancelPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomDissolveCancelPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomDissolveCancelPush;

            /**
             * Verifies a RoomDissolveCancelPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomDissolveCancelPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomDissolveCancelPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomDissolveCancelPush;

            /**
             * Creates a plain object from a RoomDissolveCancelPush message. Also converts values to other types if specified.
             * @param message RoomDissolveCancelPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomDissolveCancelPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomDissolveCancelPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomDissolveCancelPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomChatReq. */
        interface IRoomChatReq {

            /** RoomChatReq content */
            content?: (string|null);
        }

        /** Represents a RoomChatReq. */
        class RoomChatReq implements IRoomChatReq {

            /**
             * Constructs a new RoomChatReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomChatReq);

            /** RoomChatReq content. */
            public content: string;

            /**
             * Creates a new RoomChatReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomChatReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomChatReq): simplegoactor.client.RoomChatReq;

            /**
             * Encodes the specified RoomChatReq message. Does not implicitly {@link simplegoactor.client.RoomChatReq.verify|verify} messages.
             * @param message RoomChatReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomChatReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomChatReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomChatReq.verify|verify} messages.
             * @param message RoomChatReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomChatReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomChatReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomChatReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomChatReq;

            /**
             * Decodes a RoomChatReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomChatReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomChatReq;

            /**
             * Verifies a RoomChatReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomChatReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomChatReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomChatReq;

            /**
             * Creates a plain object from a RoomChatReq message. Also converts values to other types if specified.
             * @param message RoomChatReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomChatReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomChatReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomChatReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomChatResp. */
        interface IRoomChatResp {

            /** RoomChatResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomChatResp. */
        class RoomChatResp implements IRoomChatResp {

            /**
             * Constructs a new RoomChatResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomChatResp);

            /** RoomChatResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomChatResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomChatResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomChatResp): simplegoactor.client.RoomChatResp;

            /**
             * Encodes the specified RoomChatResp message. Does not implicitly {@link simplegoactor.client.RoomChatResp.verify|verify} messages.
             * @param message RoomChatResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomChatResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomChatResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomChatResp.verify|verify} messages.
             * @param message RoomChatResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomChatResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomChatResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomChatResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomChatResp;

            /**
             * Decodes a RoomChatResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomChatResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomChatResp;

            /**
             * Verifies a RoomChatResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomChatResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomChatResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomChatResp;

            /**
             * Creates a plain object from a RoomChatResp message. Also converts values to other types if specified.
             * @param message RoomChatResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomChatResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomChatResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomChatResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomChatPush. */
        interface IRoomChatPush {

            /** RoomChatPush senderId */
            senderId?: (number|Long|null);

            /** RoomChatPush seatIndex */
            seatIndex?: (number|null);

            /** RoomChatPush content */
            content?: (string|null);
        }

        /** Represents a RoomChatPush. */
        class RoomChatPush implements IRoomChatPush {

            /**
             * Constructs a new RoomChatPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomChatPush);

            /** RoomChatPush senderId. */
            public senderId: (number|Long);

            /** RoomChatPush seatIndex. */
            public seatIndex: number;

            /** RoomChatPush content. */
            public content: string;

            /**
             * Creates a new RoomChatPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomChatPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomChatPush): simplegoactor.client.RoomChatPush;

            /**
             * Encodes the specified RoomChatPush message. Does not implicitly {@link simplegoactor.client.RoomChatPush.verify|verify} messages.
             * @param message RoomChatPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomChatPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomChatPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomChatPush.verify|verify} messages.
             * @param message RoomChatPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomChatPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomChatPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomChatPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomChatPush;

            /**
             * Decodes a RoomChatPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomChatPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomChatPush;

            /**
             * Verifies a RoomChatPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomChatPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomChatPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomChatPush;

            /**
             * Creates a plain object from a RoomChatPush message. Also converts values to other types if specified.
             * @param message RoomChatPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomChatPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomChatPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomChatPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomQuickChatReq. */
        interface IRoomQuickChatReq {

            /** RoomQuickChatReq chatId */
            chatId?: (number|null);
        }

        /** Represents a RoomQuickChatReq. */
        class RoomQuickChatReq implements IRoomQuickChatReq {

            /**
             * Constructs a new RoomQuickChatReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomQuickChatReq);

            /** RoomQuickChatReq chatId. */
            public chatId: number;

            /**
             * Creates a new RoomQuickChatReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomQuickChatReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomQuickChatReq): simplegoactor.client.RoomQuickChatReq;

            /**
             * Encodes the specified RoomQuickChatReq message. Does not implicitly {@link simplegoactor.client.RoomQuickChatReq.verify|verify} messages.
             * @param message RoomQuickChatReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomQuickChatReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomQuickChatReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomQuickChatReq.verify|verify} messages.
             * @param message RoomQuickChatReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomQuickChatReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomQuickChatReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomQuickChatReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomQuickChatReq;

            /**
             * Decodes a RoomQuickChatReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomQuickChatReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomQuickChatReq;

            /**
             * Verifies a RoomQuickChatReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomQuickChatReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomQuickChatReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomQuickChatReq;

            /**
             * Creates a plain object from a RoomQuickChatReq message. Also converts values to other types if specified.
             * @param message RoomQuickChatReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomQuickChatReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomQuickChatReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomQuickChatReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomQuickChatResp. */
        interface IRoomQuickChatResp {

            /** RoomQuickChatResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomQuickChatResp. */
        class RoomQuickChatResp implements IRoomQuickChatResp {

            /**
             * Constructs a new RoomQuickChatResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomQuickChatResp);

            /** RoomQuickChatResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomQuickChatResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomQuickChatResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomQuickChatResp): simplegoactor.client.RoomQuickChatResp;

            /**
             * Encodes the specified RoomQuickChatResp message. Does not implicitly {@link simplegoactor.client.RoomQuickChatResp.verify|verify} messages.
             * @param message RoomQuickChatResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomQuickChatResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomQuickChatResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomQuickChatResp.verify|verify} messages.
             * @param message RoomQuickChatResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomQuickChatResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomQuickChatResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomQuickChatResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomQuickChatResp;

            /**
             * Decodes a RoomQuickChatResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomQuickChatResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomQuickChatResp;

            /**
             * Verifies a RoomQuickChatResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomQuickChatResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomQuickChatResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomQuickChatResp;

            /**
             * Creates a plain object from a RoomQuickChatResp message. Also converts values to other types if specified.
             * @param message RoomQuickChatResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomQuickChatResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomQuickChatResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomQuickChatResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomQuickChatPush. */
        interface IRoomQuickChatPush {

            /** RoomQuickChatPush senderId */
            senderId?: (number|Long|null);

            /** RoomQuickChatPush seatIndex */
            seatIndex?: (number|null);

            /** RoomQuickChatPush chatId */
            chatId?: (number|null);
        }

        /** Represents a RoomQuickChatPush. */
        class RoomQuickChatPush implements IRoomQuickChatPush {

            /**
             * Constructs a new RoomQuickChatPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomQuickChatPush);

            /** RoomQuickChatPush senderId. */
            public senderId: (number|Long);

            /** RoomQuickChatPush seatIndex. */
            public seatIndex: number;

            /** RoomQuickChatPush chatId. */
            public chatId: number;

            /**
             * Creates a new RoomQuickChatPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomQuickChatPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomQuickChatPush): simplegoactor.client.RoomQuickChatPush;

            /**
             * Encodes the specified RoomQuickChatPush message. Does not implicitly {@link simplegoactor.client.RoomQuickChatPush.verify|verify} messages.
             * @param message RoomQuickChatPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomQuickChatPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomQuickChatPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomQuickChatPush.verify|verify} messages.
             * @param message RoomQuickChatPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomQuickChatPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomQuickChatPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomQuickChatPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomQuickChatPush;

            /**
             * Decodes a RoomQuickChatPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomQuickChatPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomQuickChatPush;

            /**
             * Verifies a RoomQuickChatPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomQuickChatPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomQuickChatPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomQuickChatPush;

            /**
             * Creates a plain object from a RoomQuickChatPush message. Also converts values to other types if specified.
             * @param message RoomQuickChatPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomQuickChatPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomQuickChatPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomQuickChatPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomEmojiReq. */
        interface IRoomEmojiReq {

            /** RoomEmojiReq emojiId */
            emojiId?: (number|null);
        }

        /** Represents a RoomEmojiReq. */
        class RoomEmojiReq implements IRoomEmojiReq {

            /**
             * Constructs a new RoomEmojiReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomEmojiReq);

            /** RoomEmojiReq emojiId. */
            public emojiId: number;

            /**
             * Creates a new RoomEmojiReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomEmojiReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomEmojiReq): simplegoactor.client.RoomEmojiReq;

            /**
             * Encodes the specified RoomEmojiReq message. Does not implicitly {@link simplegoactor.client.RoomEmojiReq.verify|verify} messages.
             * @param message RoomEmojiReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomEmojiReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomEmojiReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomEmojiReq.verify|verify} messages.
             * @param message RoomEmojiReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomEmojiReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomEmojiReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomEmojiReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomEmojiReq;

            /**
             * Decodes a RoomEmojiReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomEmojiReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomEmojiReq;

            /**
             * Verifies a RoomEmojiReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomEmojiReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomEmojiReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomEmojiReq;

            /**
             * Creates a plain object from a RoomEmojiReq message. Also converts values to other types if specified.
             * @param message RoomEmojiReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomEmojiReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomEmojiReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomEmojiReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomEmojiResp. */
        interface IRoomEmojiResp {

            /** RoomEmojiResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomEmojiResp. */
        class RoomEmojiResp implements IRoomEmojiResp {

            /**
             * Constructs a new RoomEmojiResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomEmojiResp);

            /** RoomEmojiResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomEmojiResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomEmojiResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomEmojiResp): simplegoactor.client.RoomEmojiResp;

            /**
             * Encodes the specified RoomEmojiResp message. Does not implicitly {@link simplegoactor.client.RoomEmojiResp.verify|verify} messages.
             * @param message RoomEmojiResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomEmojiResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomEmojiResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomEmojiResp.verify|verify} messages.
             * @param message RoomEmojiResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomEmojiResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomEmojiResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomEmojiResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomEmojiResp;

            /**
             * Decodes a RoomEmojiResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomEmojiResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomEmojiResp;

            /**
             * Verifies a RoomEmojiResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomEmojiResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomEmojiResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomEmojiResp;

            /**
             * Creates a plain object from a RoomEmojiResp message. Also converts values to other types if specified.
             * @param message RoomEmojiResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomEmojiResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomEmojiResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomEmojiResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomEmojiPush. */
        interface IRoomEmojiPush {

            /** RoomEmojiPush senderId */
            senderId?: (number|Long|null);

            /** RoomEmojiPush seatIndex */
            seatIndex?: (number|null);

            /** RoomEmojiPush emojiId */
            emojiId?: (number|null);
        }

        /** Represents a RoomEmojiPush. */
        class RoomEmojiPush implements IRoomEmojiPush {

            /**
             * Constructs a new RoomEmojiPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomEmojiPush);

            /** RoomEmojiPush senderId. */
            public senderId: (number|Long);

            /** RoomEmojiPush seatIndex. */
            public seatIndex: number;

            /** RoomEmojiPush emojiId. */
            public emojiId: number;

            /**
             * Creates a new RoomEmojiPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomEmojiPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomEmojiPush): simplegoactor.client.RoomEmojiPush;

            /**
             * Encodes the specified RoomEmojiPush message. Does not implicitly {@link simplegoactor.client.RoomEmojiPush.verify|verify} messages.
             * @param message RoomEmojiPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomEmojiPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomEmojiPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomEmojiPush.verify|verify} messages.
             * @param message RoomEmojiPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomEmojiPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomEmojiPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomEmojiPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomEmojiPush;

            /**
             * Decodes a RoomEmojiPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomEmojiPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomEmojiPush;

            /**
             * Verifies a RoomEmojiPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomEmojiPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomEmojiPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomEmojiPush;

            /**
             * Creates a plain object from a RoomEmojiPush message. Also converts values to other types if specified.
             * @param message RoomEmojiPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomEmojiPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomEmojiPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomEmojiPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomVoiceReq. */
        interface IRoomVoiceReq {

            /** RoomVoiceReq mimeType */
            mimeType?: (string|null);

            /** RoomVoiceReq audioData */
            audioData?: (Uint8Array|null);

            /** RoomVoiceReq durationMs */
            durationMs?: (number|null);
        }

        /** Represents a RoomVoiceReq. */
        class RoomVoiceReq implements IRoomVoiceReq {

            /**
             * Constructs a new RoomVoiceReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomVoiceReq);

            /** RoomVoiceReq mimeType. */
            public mimeType: string;

            /** RoomVoiceReq audioData. */
            public audioData: Uint8Array;

            /** RoomVoiceReq durationMs. */
            public durationMs: number;

            /**
             * Creates a new RoomVoiceReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomVoiceReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomVoiceReq): simplegoactor.client.RoomVoiceReq;

            /**
             * Encodes the specified RoomVoiceReq message. Does not implicitly {@link simplegoactor.client.RoomVoiceReq.verify|verify} messages.
             * @param message RoomVoiceReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomVoiceReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomVoiceReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomVoiceReq.verify|verify} messages.
             * @param message RoomVoiceReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomVoiceReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomVoiceReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomVoiceReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomVoiceReq;

            /**
             * Decodes a RoomVoiceReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomVoiceReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomVoiceReq;

            /**
             * Verifies a RoomVoiceReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomVoiceReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomVoiceReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomVoiceReq;

            /**
             * Creates a plain object from a RoomVoiceReq message. Also converts values to other types if specified.
             * @param message RoomVoiceReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomVoiceReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomVoiceReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomVoiceReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomVoiceResp. */
        interface IRoomVoiceResp {

            /** RoomVoiceResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomVoiceResp. */
        class RoomVoiceResp implements IRoomVoiceResp {

            /**
             * Constructs a new RoomVoiceResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomVoiceResp);

            /** RoomVoiceResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomVoiceResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomVoiceResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomVoiceResp): simplegoactor.client.RoomVoiceResp;

            /**
             * Encodes the specified RoomVoiceResp message. Does not implicitly {@link simplegoactor.client.RoomVoiceResp.verify|verify} messages.
             * @param message RoomVoiceResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomVoiceResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomVoiceResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomVoiceResp.verify|verify} messages.
             * @param message RoomVoiceResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomVoiceResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomVoiceResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomVoiceResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomVoiceResp;

            /**
             * Decodes a RoomVoiceResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomVoiceResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomVoiceResp;

            /**
             * Verifies a RoomVoiceResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomVoiceResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomVoiceResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomVoiceResp;

            /**
             * Creates a plain object from a RoomVoiceResp message. Also converts values to other types if specified.
             * @param message RoomVoiceResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomVoiceResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomVoiceResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomVoiceResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomVoicePush. */
        interface IRoomVoicePush {

            /** RoomVoicePush senderId */
            senderId?: (number|Long|null);

            /** RoomVoicePush seatIndex */
            seatIndex?: (number|null);

            /** RoomVoicePush mimeType */
            mimeType?: (string|null);

            /** RoomVoicePush audioData */
            audioData?: (Uint8Array|null);

            /** RoomVoicePush durationMs */
            durationMs?: (number|null);
        }

        /** Represents a RoomVoicePush. */
        class RoomVoicePush implements IRoomVoicePush {

            /**
             * Constructs a new RoomVoicePush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomVoicePush);

            /** RoomVoicePush senderId. */
            public senderId: (number|Long);

            /** RoomVoicePush seatIndex. */
            public seatIndex: number;

            /** RoomVoicePush mimeType. */
            public mimeType: string;

            /** RoomVoicePush audioData. */
            public audioData: Uint8Array;

            /** RoomVoicePush durationMs. */
            public durationMs: number;

            /**
             * Creates a new RoomVoicePush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomVoicePush instance
             */
            public static create(properties?: simplegoactor.client.IRoomVoicePush): simplegoactor.client.RoomVoicePush;

            /**
             * Encodes the specified RoomVoicePush message. Does not implicitly {@link simplegoactor.client.RoomVoicePush.verify|verify} messages.
             * @param message RoomVoicePush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomVoicePush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomVoicePush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomVoicePush.verify|verify} messages.
             * @param message RoomVoicePush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomVoicePush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomVoicePush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomVoicePush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomVoicePush;

            /**
             * Decodes a RoomVoicePush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomVoicePush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomVoicePush;

            /**
             * Verifies a RoomVoicePush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomVoicePush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomVoicePush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomVoicePush;

            /**
             * Creates a plain object from a RoomVoicePush message. Also converts values to other types if specified.
             * @param message RoomVoicePush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomVoicePush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomVoicePush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomVoicePush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }
    }
}
