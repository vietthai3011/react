function CircularProgressBar({ score, size = 30, strokeWidth = 4, className = "" }) {
    const r = size / 2 - strokeWidth;
    const p = 2 * Math.PI * r;
    const offset = p * ((100 - score) / 100);

    return (
        <span className={className}>
            <svg width={size} height={size}>
                <circle
                    r={r}
                    fill="transparent"
                    cx={size / 2}
                    cy={size / 2}
                    stroke="#fff"
                    strokeWidth={strokeWidth}
                />
                <circle
                    r={r}
                    fill="transparent"
                    cx={size / 2}
                    cy={size / 2}
                    stroke="green"
                    strokeWidth={strokeWidth}
                    strokeDasharray={p}
                    strokeDashoffset={offset}
                    transform="rotate(-90)"
                    style={{ transformOrigin: "center" }}
                    strokeLinecap="round"
                />

                <text
                    fill="#fff"
                    x={size / 2}
                    y={size / 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="10"
                >
                    {score}
                </text>
            </svg>
        </span>
    );
}

export default CircularProgressBar;
