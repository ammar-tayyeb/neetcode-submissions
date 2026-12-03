class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let apearednums = []
        for ( let num of nums ){
            if (apearednums.includes(num)){
                return true
            }
            else {
                apearednums.push(num)  
                console.log(2)         }
        }
        return false
        
    }
}
