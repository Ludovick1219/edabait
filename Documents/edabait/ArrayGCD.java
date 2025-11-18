
public class Challenge {
    public static int gcd(int[] nums) {
        int result = nums[0];
        for (int i = 1; i < nums.length; i++) {
            int a = result;
            int b = nums[i];
            while (b != 0) {
                int temp = b;
                b = a % b;
                a = temp;
            }
            result = a;
        }
        return result;
    }
}