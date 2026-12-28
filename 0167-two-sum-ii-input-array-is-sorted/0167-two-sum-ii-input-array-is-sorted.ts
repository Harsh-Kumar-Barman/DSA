function twoSum(numbers: number[], target: number): number[] {
    let i: number = 0;
    let j: number = numbers.length - 1;

    console.log(numbers, target, j)

    while (i < j) {
        if (numbers[i] + numbers[j] == target) {
            return [i + 1, j + 1];
        }
        if (numbers[i] + numbers[j] < target) {
            i += 1
        } else {
            j -= 1
        }
    }
    return [];
};
