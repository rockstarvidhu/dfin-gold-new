import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AntDesign, MaterialIcons } from "@expo/vector-icons";
import { PRICE_CHART_COLOR } from "@/constants";

interface CustomDropdownProps {
  items: { label: string; value: string }[];
  value: string | null;
  onSelect: (value: string) => void;
  placeholder?: string;
  dropdownStyle?: object;
  textStyle?: object;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({
  items,
  value,
  onSelect,
  placeholder = "Select an item",
  dropdownStyle,
  textStyle,
}) => {
  const [open, setOpen] = useState(false);

  const handleToggleDropdown = () => {
    setOpen((prev) => !prev);
  };

  const handleSelectItem = (itemValue: string) => {
    onSelect(itemValue); // Call the onSelect callback
    setOpen(false); // Close the dropdown after selection
  };

  return (
    <View style={styles.container}>
      {/* Custom Dropdown Input */}
      <TouchableOpacity
        style={[styles.dropdownInput, dropdownStyle]}
        onPress={handleToggleDropdown}
      >
        <Text style={[styles.dropdownInputText, textStyle]}>
          {items.find((item) => item.value === value)?.label || placeholder}
        </Text>

        <MaterialIcons
          name={open ? "keyboard-arrow-up" : "keyboard-arrow-down"}
          size={24}
          color="#A31A1F"
        />
      </TouchableOpacity>

      {/* Dropdown List */}
      {open && (
        <View style={styles.dropdownContainer}>
          {items.map((item) => (
            <TouchableOpacity
              key={item.value}
              style={[
                styles.dropdownItem,
                value === item.value && styles.selectedItem, // Apply selected style
              ]}
              onPress={() => handleSelectItem(item.value)}
            >
              <Text
                style={[
                  styles.dropdownItemText,
                  value === item.value && styles.selectedItemText, // Apply selected text style
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    zIndex: 1, // Ensure the dropdown stays above other components
  },
  dropdownInput: {
    backgroundColor: "#F5F5F5",
    height: 50,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: "#CA7500",
  },
  dropdownInputText: {
    fontSize: 16,
    color: "#CA7500",
    fontFamily: "Manrope-Bold",
  },
  dropdownContainer: {
    position: "absolute", // Make the dropdown container absolute
    top: 105, // Position it below the dropdown input
    left: 0,
    right: 0,
    backgroundColor: PRICE_CHART_COLOR,
    borderRadius: 10,
    paddingVertical: 5,
    zIndex: 1000, // Ensure it stays above other components
  },
  dropdownItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderRadius: 5, // Add border radius for all items
  },
  dropdownItemText: {
    fontSize: 14,
    color: "#A31A1F",
    fontFamily: "Manrope-Bold",
  },
  selectedItem: {
    backgroundColor: "#F3AF51", // Highlight selected item
    borderRadius: 10, // Add border radius for the selected item
    marginHorizontal: 6,
  },
  selectedItemText: {
    // color: "#FFFFFF", // Change text color for the selected item
  },
});

export default CustomDropdown;
