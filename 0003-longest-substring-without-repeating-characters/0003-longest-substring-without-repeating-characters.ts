
function lengthOfLongestSubstring(s) {
    let maxCount = 0;
    let left = 0;

    let freqMap = new Map()

    // abcabcbb

    for (let right = 0; right < s.length; right++) {
        const currentChar = s[right];

        if (freqMap.has(currentChar) && freqMap.get(currentChar) >= left) {
            left = freqMap.get(currentChar) + 1
        }

        freqMap.set(currentChar, right)
        maxCount = Math.max(maxCount, right - left + 1)
    }
    return maxCount;

}