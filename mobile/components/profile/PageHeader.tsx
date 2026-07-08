import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { ChevronLeft } from "lucide-react-native";

interface PageHeaderProps {
  title: string;
  onBack: () => void;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, onBack }) => {
  return (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={onBack}
        accessible={true}
        accessibilityLabel="Retour"
        accessibilityHint="Retourner à la page précédente"
      >
        <ChevronLeft size={24} color="black" strokeWidth={1.5} />
      </TouchableOpacity>
      <Text
        style={styles.headerTitle}
        accessible={true}
        accessibilityRole="header"
      >
        {title}
      </Text>
      <View style={styles.placeholder} />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  placeholder: {
    width: 40,
  },
});

export default PageHeader;
