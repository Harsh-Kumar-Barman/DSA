       
function lengthOfLongestSubstring(s: string): number {
    let freqMap = new Map<string, number>();
    let maxCount: number = 0;
    let left: number = 0;

    for (let right = 0; right < s.length; right++) {
        const currentChar: string = s[right];

   
        if (freqMap.has(currentChar) && freqMap.get(currentChar) >= left) {
            left = freqMap.get(currentChar) + 1
        }

        // Store/update the character's latest index
        freqMap.set(currentChar, right);

        // Update the maximum length found so far
        maxCount = Math.max(maxCount, right - left + 1);
    }

    return maxCount;
}