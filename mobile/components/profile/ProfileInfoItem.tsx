import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { User, Mail, Phone, MapPin } from "lucide-react-native";

interface InfoItemProps {
  label: string;
  value: string;
  icon: string;
  isLast?: boolean;
}

const ProfileInfoItem: React.FC<InfoItemProps> = ({ label, value, icon, isLast = false }) => {
  const renderIcon = () => {
    switch (icon) {
      case "user":
        return <User size={18} color="#555" strokeWidth={1.5} />;
      case "envelope":
        return <Mail size={18} color="#555" strokeWidth={1.5} />;
      case "phone":
        return <Phone size={18} color="#555" strokeWidth={1.5} />;
      case "map-marker":
        return <MapPin size={18} color="#555" strokeWidth={1.5} />;
      default:
        return <User size={18} color="#555" strokeWidth={1.5} />;
    }
  };

  return (
    <View>
      <View
        style={styles.infoItem}
        accessible={true}
        accessibilityLabel={`${label}: ${value}`}
      >
        <View style={styles.infoIconContainer}>
          {renderIcon()}
        </View>
        <View style={styles.infoTextContainer}>
          <Text style={styles.infoLabel}>{label}</Text>
          <Text style={styles.infoValue}>{value}</Text>
        </View>
      </View>
      {!isLast && <View style={styles.separator} />}
    </View>
  );
};

const styles = StyleSheet.create({
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
  },
  infoIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
  separator: {
    height: 1,
    backgroundColor: "#eee",
    marginLeft: 62,
    marginRight: 15,
  },
});

export default ProfileInfoItem;
