import { useEffect, useRef, useState } from "react";

type GridProps = {
	rows?: number;
	cols?: number;
};

function generateGrid(rows: number, cols: number) {
	return [...Array.from({ length: rows * cols }, (_, index) => index + 1)];
}

export default function Grid({ rows = 3, cols = 3 }: GridProps) {
	const [grid] = useState(() => generateGrid(rows, cols));
	const [selected, setSelected] = useState<number[]>([]);
	const isDisabled = useRef<boolean>(false);
	const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

	useEffect(() => {
		const determineDisabled = () => {
			if (!!selected.length && selected.length == grid.length) {
				isDisabled.current = true;
			}
		};
		determineDisabled();
	}, [grid, selected]);

	useEffect(() => {
		function resetInterval() {
			if (intervalRef.current) {
				clearInterval(intervalRef.current);
			}
		}
		function removeBoxes() {
			resetInterval();
			intervalRef.current = setInterval(() => {
				setSelected((prev) => {
					const newBoxes = [...prev];
					newBoxes.splice(0, 1);
					return newBoxes;
				});
			}, 1000);
		}
		if (isDisabled.current && !!selected.length) {
			removeBoxes();
		}
		if (selected.length == 0) {
			resetInterval();
			isDisabled.current = false;
		}
	}, [isDisabled, selected]);

	const handleBoxClick = (boxId: number) => {
		if (isDisabled.current) return;
		if (selected.includes(boxId)) {
			setSelected((prev) => prev.filter((id) => id !== boxId));
		} else {
			setSelected((prev) => [...prev, boxId]);
		}
	};

	const isSelected = (boxId: number) => selected.includes(boxId);

	return (
		<div className="grid">
			{grid.map((box) => (
				<div
					key={box}
					className={`box ${isSelected(box) ? "selected" : ""}`}
					onClick={() => handleBoxClick(box)}
				/>
			))}
		</div>
	);
}
