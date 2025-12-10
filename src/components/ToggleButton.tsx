// 注文フォームのトグルボタンコンポーネント

type Props = {
  label: string; // ボタンに表示するラベル
  active?: boolean; //ボタンのアクティブ状態
  onClick: () => void; //クリックされたときに呼ばれる関数
};

export default function ToggleButton({
  label,
  active = false,
  onClick,
}: Props) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      style={{
        padding: "6px 12px",
        background: active ? "#0ea5e9" : "#e5e7eb",
        color: active ? "white" : "black",
        border: "none",
        borderRadius: 6,
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
}
