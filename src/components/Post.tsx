// useQueryを使って特定のポストを取得・表示するコンポーネント

import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const Post = ({ postId }: { postId: number }) => {
  const { data, isLoading, error, isFetching } = useQuery({
    queryKey: ["post", postId],
    queryFn: async () => {
      const { data } = await axios.get(
        `https://jsonplaceholder.typicode.com/posts/${postId} `
      );

      return data;
    },
    enabled: !!postId,
  });

  if (error) return <div>エラーが発生しました</div>;
  if (isLoading) return <div>読み込み中...</div>;

  return (
    <div>
      <h1>ポスト一覧詳細</h1>
      {isFetching && <p>更新中...</p>}

      <div>
        <h1>{data.title}</h1>
        <div>
          <p>{data.body}</p>
        </div>
      </div>
    </div>
  );
};

export default Post;
