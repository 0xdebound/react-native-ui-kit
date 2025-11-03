import {
  Animated,
  LayoutChangeEvent,
  ScrollView,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { Colors, Texts } from "@/constants/theme";
import React, { useEffect, useRef, useState } from "react";

interface Tab {
  label: string;
  value: string;
}

interface TabSelectorProps {
  tabs: Tab[];
  selectedValue: string;
  onTabChange: (value: string) => void;
  activeColor?: string;
  inactiveColor?: string;
  underlineColor?: string;
  underlineHeight?: number;
  tabSpacing?: number;
  width?: number;
  style?: ViewStyle;
  tabStyle?: ViewStyle;
  activeTextStyle?: TextStyle;
  inactiveTextStyle?: TextStyle;
}

export const TabSelector: React.FC<TabSelectorProps> = ({
  tabs,
  selectedValue,
  onTabChange,
  activeColor = Colors.primary,
  inactiveColor = Colors.gray400,
  underlineColor = Colors.primary,
  underlineHeight = 2,
  tabSpacing = 24,
  width,
  style,
  tabStyle,
  activeTextStyle,
  inactiveTextStyle,
}) => {
  const [tabLayouts, setTabLayouts] = useState<{
    [key: string]: { x: number; width: number };
  }>({});
  const [containerWidth, setContainerWidth] = useState(0);
  const [totalTabsWidth, setTotalTabsWidth] = useState(0);
  const underlinePosition = useRef(new Animated.Value(0)).current;
  const underlineWidth = useRef(new Animated.Value(0)).current;
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    const selectedTab = tabLayouts[selectedValue];
    if (selectedTab) {
      Animated.parallel([
        Animated.spring(underlinePosition, {
          toValue: selectedTab.x,
          useNativeDriver: true,
          tension: 50,
          friction: 7,
        }),
        Animated.spring(underlineWidth, {
          toValue: selectedTab.width,
          useNativeDriver: true,
          tension: 50,
          friction: 7,
        }),
      ]).start();

      // Auto-scroll to selected tab if it's outside the visible area
      if (scrollViewRef.current && totalTabsWidth > containerWidth) {
        const scrollToX = Math.max(
          0,
          selectedTab.x - containerWidth / 2 + selectedTab.width / 2
        );
        scrollViewRef.current.scrollTo({ x: scrollToX, animated: true });
      }
    }
  }, [selectedValue, tabLayouts, containerWidth, totalTabsWidth]);

  useEffect(() => {
    // Calculate total width of all tabs
    const totalWidth = Object.values(tabLayouts).reduce((sum, layout) => {
      return Math.max(sum, layout.x + layout.width);
    }, 0);
    setTotalTabsWidth(totalWidth);
  }, [tabLayouts]);

  const handleTabLayout = (value: string, event: LayoutChangeEvent) => {
    const { x, width } = event.nativeEvent.layout;
    setTabLayouts((prev) => ({
      ...prev,
      [value]: { x, width },
    }));
  };

  const handleContainerLayout = (event: LayoutChangeEvent) => {
    const { width: layoutWidth } = event.nativeEvent.layout;
    setContainerWidth(layoutWidth);
  };

  const handleTabPress = (value: string) => {
    onTabChange(value);
  };

  const isScrollable = totalTabsWidth > containerWidth && containerWidth > 0;
  const tabWidth =
    width && !isScrollable
      ? (width - (tabs.length - 1) * tabSpacing) / tabs.length
      : undefined;

  return (
    <View
      style={[styles.container, width ? { width } : null, style]}
      onLayout={handleContainerLayout}
    >
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        scrollEnabled={isScrollable}
        contentContainerStyle={[
          styles.tabsContainer,
          { gap: tabSpacing },
          !isScrollable && width ? { width } : null,
        ]}
      >
        {tabs.map((tab) => {
          const isSelected = tab.value === selectedValue;
          return (
            <TouchableOpacity
              key={tab.value}
              onPress={() => handleTabPress(tab.value)}
              onLayout={(event) => handleTabLayout(tab.value, event)}
              style={[
                styles.tab,
                tabWidth ? { width: tabWidth } : null,
                tabStyle,
              ]}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.tabText,
                  {
                    color: isSelected ? activeColor : inactiveColor,
                    fontWeight: isSelected ? "600" : "400",
                  },
                  isSelected ? activeTextStyle : inactiveTextStyle,
                ]}
                numberOfLines={1}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}

        {/* Animated underline - inside ScrollView so it scrolls with content */}
        <Animated.View
          style={[
            styles.underline,
            {
              backgroundColor: underlineColor,
              height: underlineHeight,
              transform: [
                { translateX: underlinePosition },
                { scaleX: underlineWidth },
              ],
            },
          ]}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  tabsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  tab: {
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  tabText: {
    fontSize: Texts.fontSize.sm,
    textAlign: "center",
  },
  underline: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: 1,
    transformOrigin: "left",
  },
});
