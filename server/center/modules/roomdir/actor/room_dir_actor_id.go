package actor

import "fmt"

const RoomDirectorySingletonID int32 = 1 //全局房间目录 Actor 唯一单例 ID

/*
全局房间目录 ActorID
*/
type RoomDirectoryActorID struct {
	SingletonID int32 //全局单例 ID（固定为 1）
}

/*
功能: String 返回 ActorID 文本表示
*/
func (roomDirectoryActorID RoomDirectoryActorID) String() string {
	return fmt.Sprintf("RoomDirectoryActor(%d)", roomDirectoryActorID.SingletonID)
}
