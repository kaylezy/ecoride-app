import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";
import { UpcomingRideFilter } from "../types/upcomingRideTypes";

interface FilterOption {
  key: UpcomingRideFilter;
  label: string;
}

const FILTERS: FilterOption[] = [
  { key: "all", label: "All" },
  { key: "today", label: "Today" },
  { key: "tomorrow", label: "Tomorrow" },
  { key: "next_week", label: "Next Week" },
];

interface UpcomingRideFilterTabsProps {
  activeFilter: UpcomingRideFilter;
  onChange: (filter: UpcomingRideFilter) => void;
}

export const UpcomingRideFilterTabs: React.FC<UpcomingRideFilterTabsProps> = ({
  activeFilter,
  onChange,
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      // flexGrow: 0 stops the ScrollView from stretching to fill the screen
      style={styles.scroll}
      contentContainerStyle={styles.row}
    >
      {FILTERS.map((filter) => {
        const isActive = activeFilter === filter.key;
        return (
          <TouchableOpacity
            key={filter.key}
            style={[styles.chip, isActive && styles.chipActive]}
            onPress={() => onChange(filter.key)}
          >
            <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
              {filter.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
    flexShrink: 0,
    height: 40, 
  },
  row: {
    gap: 20,
    alignItems: "center", 
  },
  chip: {
    height: 36, 
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#34A853",
    borderRadius: 10,
    paddingHorizontal: 18,
    backgroundColor: "#FFFFFF",
  },
  chipActive: {
    backgroundColor: "#34A853",
  },
  chipText: {
    fontFamily: "semibold",
    fontSize: 13,
    color: "#34A853",
  },
  chipTextActive: {
    color: "#FFFFFF",
  },
});