import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";

interface ProfileMenuItemProps {
  title: string;
  icon: any;
  onPress: () => void;
}

const ProfileMenuItem: React.FC<ProfileMenuItemProps> = ({
  title,
  icon,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.item}
      accessible={true}
      accessibilityLabel={title}
      accessibilityHint={`Touchez pour afficher ${title.toLowerCase()}`}
      onPress={onPress}
    >
      <View style={styles.itemContent}>
        <Feather name={icon} size={22} color="#333" />
        <Text style={styles.itemText}>{title}</Text>
      </View>
      <Feather name="chevron-right" size={22} color="#999" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  itemContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  itemText: {
    fontSize: 16,
    marginLeft: 15,
  },
});

export default ProfileMenuItem;
