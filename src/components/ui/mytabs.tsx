import { Text, View, StyleSheet, Pressable } from "react-native";
import { useState } from "react";

type SelectedTabs = "pomodoro" | "shortBreak" | "longBreak";

export type { SelectedTabs };

type TabsProps = {
  onModeChange: (timerMode: SelectedTabs) => void;
}

export default function Tabs({onModeChange}: TabsProps) {
  const tabs = ["Pomodoro", "Short Break", "Long Break"];

  const [timerMode, setTimerMode] = useState<SelectedTabs>("pomodoro");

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
      {tabs.map((item: SelectedTabs) => {
        const isSelected = timerMode == item;

        return (
          <View key={item}>
            <Pressable
              onPress={() => {
                setTimerMode(item);
                onModeChange(item);
              }}
            >
              <Text
                style={[
                  styles.countdownTextStyles,
                  isSelected && styles.activeTab,
                ]}
              >
                {item}
              </Text>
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
