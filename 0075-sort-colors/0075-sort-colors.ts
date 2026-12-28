// /**
//  Do not return anything, modify nums in-place instead.
//  */
// function sortColors(nums: number[]): void {
    
// };


function sortColors(nums) {
    let z = 0;
    let o = 0;
    let t = 0;
    let i = 0;

    for (let j = 0; j < nums.length; j++) {
        if (nums[j] == 0) {
            z+=1;
        } else if (nums[j] == 1) {
            o+=1
        } else { t+=1 }

    }
    console.log(z, o, t)

    while (z > 0) {
        nums[i] = 0
        i++;
        z--;
    }
    while (o > 0) {
        nums[i] = 1
        i++;
        o--;
    }
    while (t > 0) {
        nums[i] = 2
        i++;
        t--;
    }

    return nums
}