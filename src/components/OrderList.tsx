// オーダー一覧コンポーネント

import { useDeleteOrder } from "../hooks/useDeleteOrder";
import useOrders from "../hooks/useOrder";

const OrderList = () => {
  const { data, isLoading, isError, isFetching } = useOrders();
  const { mutate: deleteMutate } = useDeleteOrder();

  if (isLoading) return <span>Loading...</span>;
  if (isError) return <span>Error!</span>;

  return (
    <div>
      <h1>オーダー一覧</h1>
      {isFetching && <p>更新中...</p>}
      <ul>
        {data?.map((order) => (
          <li key={order.id}>
            <p>
              <strong>商品名：</strong> {order.product}
            </p>
            <p>
              <strong>数量：</strong> {order.quantity}
            </p>
            <p>
              <strong>名前：</strong> {order.name}
            </p>
            <p>
              <strong>メールアドレス：</strong> {order.email}
            </p>
            <p>
              <strong>配送方法：</strong> {order.deliveryMethod}
            </p>
            <p>
              <strong>支払方法：</strong> {order.paymentMethod}
            </p>
            <p>
              <strong>配送日：</strong> {order.deliveryDate?.toString()}
            </p>
            <p>
              <strong>特記事項：</strong> {order.remarks}
            </p>
            <button onClick={() => order.id && deleteMutate(order.id)}>
              削除
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OrderList;
