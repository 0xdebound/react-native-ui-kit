import { Colors, Margins } from "@/constants/theme";
import { ScrollView, StyleSheet, View } from "react-native";

import { Button } from "../reusable/button";
import { Card } from "../reusable/card";
import { CircularProgress } from "../reusable/circular-progress";
import { Counter } from "../reusable/counter";
import { Divider } from "../reusable/divider";
import { Input } from "../reusable/input";
import { Ionicons } from "@expo/vector-icons";
import { Modal } from "../reusable/modal";
import { NavBar } from "../reusable/navbar";
import { NavButton } from "../reusable/nav-button";
import { ProgressBar } from "../reusable/progress-bar";
import { Slider } from "../reusable/slider";
import { Space } from "../reusable/space";
import { Switch } from "../reusable/switch";
import { TabSelector } from "../reusable/tab-selector";
import { Tag } from "../reusable/tag";
import { Text } from "../reusable/text";
import { TextField } from "../reusable/textfield";
import { showToast } from "../reusable/toast";
import { useState } from "react";

export function HomeScreen() {
  const [selectedTab, setSelectedTab] = useState("Overview");
  const [sliderValue, setSliderValue] = useState(3);
  const [modalVisible, setModalVisible] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const tabs = [
    { label: "Overview", value: "Overview" },
    { label: "Goals", value: "Goals" },
    { label: "Progress", value: "Progress" },
    { label: "Settings", value: "Settings" },
    { label: "One", value: "One" },
    { label: "Two", value: "Two" },
  ];

  return (
    <View style={styles.container}>
      <NavBar
        left={<NavButton iconName="menu" onPress={() => {}} />}
        middle={
          <Text size={3} boldness={3}>
            Home
          </Text>
        }
      />

      {/* Tab Selector */}
      <View style={styles.tabContainer}>
        <TabSelector
          tabs={tabs}
          selectedValue={selectedTab}
          onTabChange={setSelectedTab}
        />
      </View>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
      >
        <ProgressBar current={30} max={100} />
        <Space />
        <Switch value={false} onValueChange={() => {}} />
        <Space />
        <Tag>Tag</Tag>
        <Space />
        <Tag minWidth={40} selected loading>
          Loading
        </Tag>
        <Space />
        <Tag selected>Tag hehe</Tag>
        <Space />
        <CircularProgress percentage={70} diameter={100} thickness={10}>
          <Tag selected>Tag</Tag>
        </CircularProgress>
        <Space />

        <Card border>
          <Text size={3} boldness={2} lightness={5}>
            Home Screen
          </Text>
        </Card>
        <Divider />
        <Space />
        <Button onPress={() => setModalVisible(true)} text="Open Modal" />
        <Space />
        <Button
          onPress={() =>
            showToast({
              type: "success",
              text1: "Success Toast",
              text2: "This is a success message!",
            })
          }
          text="Show Toast"
        />
        <Space />
        <Button onPress={() => {}} text="Loading" loading />
        <Space />
        <Input
          // error="Error"
          rightLabel="₹"
          placeholder="0"
          label="Goal"
          value=""
          onChangeText={() => {}}
        />
        <Space />
        <Input
          leftIcon={<Ionicons name="search" size={20} color={Colors.gray400} />}
          placeholder="Search..."
          value={searchValue}
          onChangeText={setSearchValue}
        />
        <Space />
        <Counter value={0} onValueChange={() => {}} />
        <Space />
        <Slider
          value={sliderValue}
          minValue={0}
          maxValue={10}
          step={1}
          onValueChange={setSliderValue}
        />
        <Space />
        <TextField
          label="Text Field"
          placeholder="Enter text"
          value=""
          onChangeText={() => {}}
        />
        <Space />
        {/* Text Demo Section */}
        <Card border>
          <View style={styles.textDemoRow}>
            <View style={styles.textDemoColumn}>
              <Text size={4} boldness={3} lightness={5}>
                Normal Text
              </Text>
              <Space />
              <Text size={2} boldness={2} lightness={4}>
                This is a sample text
              </Text>
              <Space />
              <Text size={1} boldness={1} lightness={3}>
                Small light text
              </Text>
            </View>
            <View style={styles.textDemoColumn}>
              <Text size={4} loading loadingLines={1} loadingWidth="40%" />
              <Space />
              <Text size={2} loading loadingLines={1} loadingWidth="80%" />
              <Space />
              <Text size={1} loading loadingLines={2} loadingWidth="60%" />
            </View>
          </View>
        </Card>

        <Space />

        {/* Nested Text Example - "Would you like to sign in later? Skip" */}
        <Card border>
          <Text size={3} boldness={2} lightness={5}>
            Would you like to sign in later?{" "}
            <Text
              size={3}
              boldness={3}
              lightness={5}
              underline
              onPress={() =>
                showToast({ type: "info", text1: "Skip pressed!" })
              }
            >
              Skip
            </Text>
          </Text>
          <Space />
          <Text size={2} boldness={2} lightness={4}>
            This is{" "}
            <Text color="#4ecdc4" italic>
              italic text
            </Text>{" "}
            and <Text underline>underlined text</Text>
          </Text>
          <Space />
          <Text size={2} boldness={2} lightness={4}>
            You can combine{" "}
            <Text
              boldness={4}
              italic
              underline
              onPress={() =>
                showToast({
                  type: "success",
                  text1: "Styled text pressed!",
                })
              }
            >
              bold, italic, and underline
            </Text>{" "}
            together
          </Text>
          <Space />
          <Text size={2} boldness={2} lightness={4}>
            Custom <Text color="#ff6b6b">red color</Text> and{" "}
            <Text strike>strikethrough</Text> text
          </Text>
          <Space />
          <Text size={2} boldness={2} lightness={4}>
            <Text color="#4ecdc4" underline strike boldness={4}>
              All styles combined
            </Text>
          </Text>
        </Card>

        <Space />

        <Modal modalVisible={modalVisible} setModalVisible={setModalVisible}>
          <Text size={4} boldness={3} lightness={5}>
            Add New Goal
          </Text>
          <Space />
          <Input
            placeholder="Enter goal name"
            label="Goal Name"
            value=""
            onChangeText={() => {}}
          />
          <Space />
          <Input
            rightLabel="₹"
            placeholder="0"
            label="Target Amount"
            value=""
            onChangeText={() => {}}
          />
          <Space />
          <Button onPress={() => setModalVisible(false)} text="Save Goal" />
          <Space />
          <Button
            onPress={() => setModalVisible(false)}
            text="Cancel"
            mode="secondary"
          />
        </Modal>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.gray0,
  },
  tabContainer: {
    paddingHorizontal: Margins.base,
    backgroundColor: Colors.gray0,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    margin: Margins.base,
    justifyContent: "center",
    alignItems: "center",
  },
  textDemoRow: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
  },
  textDemoColumn: {
    flex: 1,
    marginHorizontal: 8,
  },
});
