import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

// 개발 모드의 핫 리로드에서도 연결을 재사용하기 위해 global에 보관합니다.
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

export function getMongoClient(): Promise<MongoClient> | null {
  if (!uri) return null;
  if (!globalForMongo._mongoClientPromise) {
    // 연결이 안 될 때 기본 30초 대신 5초 안에 실패하도록 합니다.
    const promise = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 }).connect();
    // 연결에 실패하면 캐시를 비워, 다음 요청에서 다시 연결을 시도합니다.
    promise.catch(() => {
      if (globalForMongo._mongoClientPromise === promise) {
        globalForMongo._mongoClientPromise = undefined;
      }
    });
    globalForMongo._mongoClientPromise = promise;
  }
  return globalForMongo._mongoClientPromise;
}

export const dbName = process.env.MONGODB_DB ?? "linknamu";
