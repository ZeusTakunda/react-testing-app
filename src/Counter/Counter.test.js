import { render, fireEvent } from "@testing-library/react";
import Counter from "./Counter";

describe(Counter, () => {
    it("counter displays correct initial count", () => {
        const { getByTestId } = render(<Counter initialCount={0} />);
        const countValue = Number(getByTestId("count").textContent);
        expect(countValue).toEqual(0);
    });
    it("count should increment by 1 if the increment button is clicked", () => {
        const { getByTestId, getByRole } = render(<Counter initialCount={0} />);
        const incrementBtn = getByRole("button", { name: "Increment" });
        fireEvent.click(incrementBtn)
        const countValue = Number(getByTestId("count").textContent);
        expect(countValue).toEqual(1);
    });
    it("count should decrement by 1 if the increment button is clicked", () => {
        const { getByTestId, getByRole } = render(<Counter initialCount={0} />);
        const incrementBtn = getByRole("button", { name: "Decrement" });
        fireEvent.click(incrementBtn)
        const countValue = Number(getByTestId("count").textContent);
        expect(countValue).toEqual(-1);
    });
    it("count should restart if the button is clicked", () => {
        const { getByTestId, getByRole } = render(<Counter initialCount={9} />);
        const incrementBtn = getByRole("button", { name: "Increment" });
        fireEvent.click(incrementBtn)
        const countValue1 = Number(getByTestId("count").textContent);
        expect(countValue1).toEqual(10);
        const restartBtn = getByRole("button", { name: "Restart" });
        fireEvent.click(restartBtn)
        const countValue = Number(getByTestId("count").textContent);
        expect(countValue).toEqual(0);
    });
    it("count should switch sign if the switch button is clicked", () => {
        const { getByTestId, getByRole } = render(<Counter initialCount={-2} />);
        const incrementBtn = getByRole("button", { name: "Switch Signs" });
        fireEvent.click(incrementBtn)
        const countValue = Number(getByTestId("count").textContent);
        expect(countValue).toEqual(2);
    });
});