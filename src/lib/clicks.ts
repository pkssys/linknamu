import { MongoClient } from "mongodb";

/** 링크 id별 클릭 수 */
export type ClickCounts = Record<string, number>;

type ClickDoc = { _id: string; count: number };

// 개발 서버가 코드를 다시 불러와도 연결이 계속 늘어나지 않도록 전역에 보관한다
const globalForMongo = globalThis as unknown as { mongoClient?: MongoClient };

function clicksCollection() {
  const url = process.env.MONGODB_URL;
  if (!url) throw new Error("MONGODB_URL 환경 변수가 없습니다.");

  globalForMongo.mongoClient ??= new MongoClient(url, {
    serverSelectionTimeoutMS: 8000,
  });
  return globalForMongo.mongoClient
    .db("linknamu")
    .collection<ClickDoc>("clicks");
}

export async function getClickCounts(): Promise<ClickCounts> {
  const docs = await clicksCollection().find().toArray();
  return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
}

/** 클릭 수를 1 늘리고 늘어난 값을 돌려준다 ($inc라서 동시에 눌러도 누락되지 않는다) */
export async function incrementClickCount(id: string): Promise<number> {
  const doc = await clicksCollection().findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  if (!doc) throw new Error("클릭 수를 저장하지 못했습니다.");
  return doc.count;
}
