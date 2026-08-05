import { Link } from "expo-router";
import { Pressable, Text, View } from "@/tw";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <Text className="h1 text-center text-lingua-purple">Mezlon</Text>
      <Text className="body-lg mt-3 text-center text-text-secondary">
        Learn languages with your AI teacher.
      </Text>
      <Link href="./onboarding" asChild>
        <Pressable
          accessibilityRole="button"
          className="mt-8 rounded-control bg-lingua-purple px-7 py-4"
        >
          <Text className="h4 text-white">Open onboarding</Text>
        </Pressable>
      </Link>
    </View>
  );
}
