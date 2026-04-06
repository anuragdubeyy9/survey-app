const Question = ({ data, onAnswer, answer }) => {
  return (
    <div style={{ textAlign: "center" }}>
      <h2>{data.text}</h2>

      {/* Rating */}
      {data.type === "rating" &&
        [...Array(data.scale)].map((_, i) => (
          <button
            key={i}
            style={{
              margin: "5px",
              background: answer === i + 1 ? "green" : "white",
            }}
            onClick={() => onAnswer(data.id, i + 1)}
          >
            {i + 1}
          </button>
        ))}

      {/* Text */}
      {data.type === "text" && (
        <textarea
          value={answer || ""}
          onChange={(e) => onAnswer(data.id, e.target.value)}
        />
      )}
    </div>
  );
};

export default Question;