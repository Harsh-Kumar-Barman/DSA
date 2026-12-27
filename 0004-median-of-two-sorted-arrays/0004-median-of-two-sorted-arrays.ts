
function findMedianSortedArrays(nums1: number[], nums2: number[]): number {
    // Always run binary search on the smaller array to ensure O(log(min(m, n)))
    if (nums1.length > nums2.length) {
        return findMedianSortedArrays(nums2, nums1);
    }

    const m = nums1.length;
    const n = nums2.length;
    let low = 0;
    let high = m;

    while (low <= high) {
        // Partition indices for nums1 and nums2
        const partitionX = Math.floor((low + high) / 2);
        const partitionY = Math.floor((m + n + 1) / 2) - partitionX;

        // Handle edge cases where partition is at the very start (0) or very end (length)
        const maxLeftX = partitionX === 0 ? -Infinity : nums1[partitionX - 1]!;
        const minRightX = partitionX === m ? Infinity : nums1[partitionX]!;

        const maxLeftY = partitionY === 0 ? -Infinity : nums2[partitionY - 1]!;
        const minRightY = partitionY === n ? Infinity : nums2[partitionY]!;

        // Check if we found the valid partition
        if (maxLeftX <= minRightY && maxLeftY <= minRightX) {
            if ((m + n) % 2 === 0) {
                return (Math.max(maxLeftX, maxLeftY) + Math.min(minRightX, minRightY)) / 2;
            } else {
                return Math.max(maxLeftX, maxLeftY);
            }
        } else if (maxLeftX > minRightY) {
            // Too far right in nums1; move left
            high = partitionX - 1;
        } else {
            // Too far left in nums1; move right
            low = partitionX + 1;
        }
    }

    throw new Error("Input arrays are not sorted.");
}