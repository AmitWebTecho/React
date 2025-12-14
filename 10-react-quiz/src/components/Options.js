function Options({ question, dispatch, answer, points }) {
  function handlePoints(selectedOption) {
    if (question.correctOption === selectedOption)
      return points + question.points;
    else return points;
  }

  return (
    <div className="options">
      {question.options.map((option, indexOfoption) => (
        <button
          className={`btn btn-option ${
            indexOfoption === answer ? "answer" : ""
          } ${
            answer !== null &&
            (indexOfoption === question.correctOption ? "correct" : "wrong")
          }`}
          key={option}
          disabled={answer !== null}
          onClick={() =>
            dispatch({
              type: "newAnswer",
              payload: indexOfoption,
              points: handlePoints(indexOfoption),
            })
          }
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default Options;
