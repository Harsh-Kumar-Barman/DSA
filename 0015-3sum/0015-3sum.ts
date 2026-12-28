
function threeSum(nums: number[]): number[][] {
    nums.sort((a, b) => a - b);
    let res: number[][] = [];
    let len: number = nums.length

    for (let i = 0; i < len - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        let j: number = i + 1;
        let k: number = len - 1;

        while (j < k) {
            if (nums[i] + nums[j] + nums[k] === 0) {
                res.push([nums[i], nums[j], nums[k]]);
                while (j < k && nums[j] == nums[j + 1]) {
                    j++
                }
                while (j < k && nums[k] == nums[k - 1]) {
                    k--
                }
                j++;
                k--;
            }
            else if (nums[i] + nums[j] + nums[k] < 0) {
                j++
            } else {
                k--
            }
        }

    }

    return res

};