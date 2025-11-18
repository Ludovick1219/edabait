
import java.util.function.Supplier;

public class Challenge {
    public static Supplier<String> redundant(String str) {
        return () -> str;
    }
}