import { Link } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { images } from "@/constants/images";
import { Image, Pressable, Text, View } from "@/tw";

export default function OnboardingScreen() {
  return (
    <SafeAreaView edges={["top", "bottom"]} style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <View className="flex-1 px-6 pb-4 pt-2">
        <View className="flex-row items-center justify-center gap-2">
          <Image
            source={images.mascotLogo}
            contentFit="contain"
            className="h-[58px] w-[58px] max-[375px]:h-11 max-[375px]:w-11"
          />
          <Text className="font-poppins-bold text-[40px] leading-[48px] tracking-[-1px] text-ink max-[375px]:text-[32px] max-[375px]:leading-[39px]">
            Mezlon
          </Text>
        </View>

        <View className="flex-1 min-h-0 pt-3">
          <View className="gap-0.5">
            <Text className="font-poppins-bold text-[38px] leading-[49px] tracking-[-1.2px] text-ink max-[375px]:text-[30px] max-[375px]:leading-[38px]">
              Your AI language
            </Text>
            <Text className="font-poppins-bold text-[38px] leading-[49px] tracking-[-1.2px] text-lingua-purple max-[375px]:text-[30px] max-[375px]:leading-[38px]">
              teacher.
            </Text>
            <Text className="body-lg pt-2.5 leading-[26px] text-text-secondary max-[375px]:text-[14px] max-[375px]:leading-[22px]">
              Real conversations, personalized{"\n"}lessons, anytime, anywhere.
            </Text>
          </View>

          <View className="relative flex-1 min-h-0 pt-2">
            <SpeechBubble
              bubbleClassName="left-[1%] top-[9%] -rotate-[7deg] bg-[#EFF7FF]"
              tailClassName="bg-[#EFF7FF]"
              text="Hello!"
              textClassName="text-ink"
            />
            <SpeechBubble
              bubbleClassName="right-0 top-[4%] rotate-[10deg] bg-[#F5F4FF]"
              tailClassName="bg-[#F5F4FF]"
              text="¡Hola!"
              textClassName="text-lingua-purple"
            />
            <SpeechBubble
              bubbleClassName="right-0 top-[34%] rotate-[10deg] bg-[#FFF4EE]"
              tailClassName="bg-[#FFF4EE]"
              text="你好!"
              textClassName="text-[#FF4D4F]"
            />
            <Image
              source={images.mascotWelcome}
              contentFit="contain"
              className="h-full w-full"
            />
          </View>
        </View>

        <Link href="/sign-up" asChild>
          <Pressable
            accessibilityRole="button"
            className="relative mt-2 flex-row items-center justify-center rounded-[22px] bg-lingua-purple py-3.5 active:bg-lingua-deep-purple max-[375px]:py-2.5"
          >
            <Text className="font-poppins-semibold text-[24px] leading-[31px] text-white max-[375px]:text-[19px] max-[375px]:leading-[25px]">
              Get Started
            </Text>
            <Text className="absolute right-7 font-poppins-medium text-[46px] leading-[38px] text-white max-[375px]:right-6 max-[375px]:text-[36px] max-[375px]:leading-[30px]">
              ›
            </Text>
          </Pressable>
        </Link>
      </View>
    </SafeAreaView>
  );
}

function SpeechBubble({
  bubbleClassName,
  tailClassName,
  text,
  textClassName,
}: {
  bubbleClassName: string;
  tailClassName: string;
  text: string;
  textClassName: string;
}) {
  return (
    <View
      className={`absolute z-10 rounded-[22px] px-6 py-4 max-[375px]:rounded-[18px] max-[375px]:px-4 max-[375px]:py-2.5 ${bubbleClassName}`}
    >
      <View
        className={`absolute bottom-[-7px] left-7 h-5 w-5 rotate-45 max-[375px]:bottom-[-5px] max-[375px]:left-5 max-[375px]:h-4 max-[375px]:w-4 ${tailClassName}`}
      />
      <Text
        className={`font-poppins-medium text-[24px] leading-[30px] max-[375px]:text-[18px] max-[375px]:leading-[23px] ${textClassName}`}
      >
        {text}
      </Text>
    </View>
  );
}
