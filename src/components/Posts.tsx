// useQueryを使ってポスト一覧を取得・表示するコンポーネント

import { useQuery } from "@tanstack/react-query";
import axios from "axios";

// 型定義
type PostType = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

const Posts = ({
  setPostId,
}: {
  setPostId: React.Dispatch<React.SetStateAction<number>>;
}) => {
  const { data, isLoading, error, isFetching } = useQuery<PostType[]>({
    queryKey: ["posts"],
    queryFn: async () => {
      const { data } = await axios.get<PostType[]>(
        "https://jsonplaceholder.typicode.com/posts"
      );

      return data;
    },
  });

  if (error) return <div>エラーが発生しました</div>;
  if (isLoading) return <div>読み込み中...</div>;

  return (
    <>
      <div>
        <h1>ポスト一覧</h1>

        {isFetching && <p>更新中...</p>}
        <div>
          {data?.map((post) => (
            <p key={post.id}>
              <button onClick={() => setPostId(post.id)}>{post.title}</button>
            </p>
          ))}
        </div>
      </div>
    </>
  );
};

export default Posts;
