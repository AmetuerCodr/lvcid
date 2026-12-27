import { Text, View, StyleSheet, Pressable } from "react-native";
import { useState } from "react";
type SwitchState = "Pomodoro" | "Short Break" | "Long Break"

export default function Tabs() {
  const switches: SwitchState[] = ["Pomodoro", "Short Break", "Long Break"];

  const [activeTab, setActiveTab] = useState<SwitchState>("Pomodoro");

  return (
    <View style={{ justifyContent: 'space-between', alignItems: 'center', gap: 12, flexDirection: "row", paddingHorizontal: 16 }}>
    {switches.map((item: SwitchState) => {
      const isSelected = activeTab == item;

      return (
        <View key={item}>
          <Pressable
            onPress={() => {
              setActiveTab(item)
            }}
          >
            <Text style={[styles.countdownTextStyles, isSelected && styles.activeTab]}>{item}</Text>
          </Pressable>
        </View>
   )
    })}
  </View>
  )
}



const styles = StyleSheet.create({
  activeTab: {
    backgroundColor: "white",
    color: "black"
  },

  countdownTextStyles: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    flex: 1,
    backgroundColor: '#171717',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    color: "white",
    borderRadius: 10,
    fontSize: 16,
  },
})
