
function sortColors(nums: number[]): number[] {
    let low: number = 0;
    let mid: number = 0;
    let high: number = nums.length - 1;


    while (mid <= high) {
        if (nums[mid] === 0) {
            nums[mid] = nums[low]
            nums[low] = 0
            low++;
            mid++
        } else if (nums[mid] === 1) {
            mid++
        } else {
            let num: number = nums[high]
            nums[high] = nums[mid]
            nums[mid] = num
            high--;
        }
    }
    return nums
}