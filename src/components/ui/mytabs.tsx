import { View, StyleSheet, Pressable } from "react-native";
import Animated, { useReducedMotion } from "react-native-reanimated";

type SelectedTabs = "pomodoro" | "shortBreak" | "longBreak";

export type { SelectedTabs };

type TabsProps = {
  selectedMode: SelectedTabs;
  onModeChange: (timerMode: SelectedTabs) => void;
}

export default function Tabs({ selectedMode, onModeChange }: TabsProps) {
  const tabs: SelectedTabs[] = ["pomodoro", "shortBreak", "longBreak"];
  const reduceMotion = useReducedMotion();

  const names: Record<SelectedTabs, string> = {
    pomodoro: "Pomodoro",
    shortBreak: "Short Break",
    longBreak: "Long Break"
  }

  return (
    <View
      style={{
        justifyContent: "space-between",
        alignItems: "center",
        gap: 12,
        flexDirection: "row",
        paddingHorizontal: 16,
      }}
    >
      {tabs.map((item) => {
        const isSelected = selectedMode === item;

        return (
          <View key={item}>
            <Pressable onPress={() => onModeChange(item)}>
              <Animated.Text
                style={[
                  styles.countdownTextStyles,
                  isSelected && styles.activeTab,
                  {
                    transitionProperty: ["backgroundColor", "color"],
                    transitionDuration: reduceMotion ? 0 : 200,
                    transitionTimingFunction: "ease-out",
                  },
                ]}
              >
                {names[item]}
              </Animated.Text>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  activeTab: {
    backgroundColor: "white",
    color: "black",
  },

  countdownTextStyles: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    flex: 1,
    backgroundColor: "#171717",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.05)",
    color: "white",
    borderRadius: 10,
    fontSize: 16,
  },
});
