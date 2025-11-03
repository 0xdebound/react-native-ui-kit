import { Borders, Colors, Spacings, Texts } from "@/constants/theme";
import { ScrollView, StyleSheet, View } from "react-native";

import { NavButton } from "./nav-button";
import RNModal from "react-native-modal";
import React from "react";
import { Text } from "./text";

interface ModalProps {
  modalVisible: boolean;
  setModalVisible: (visible: boolean) => void;
  children?: React.ReactNode;
  title?: string;
  maxHeight?: number;
}

export const Modal: React.FC<ModalProps> = ({
  modalVisible,
  setModalVisible,
  children,
  title,
  maxHeight,
}) => {
  return (
    <RNModal
      isVisible={modalVisible}
      onBackdropPress={() => setModalVisible(false)}
      onSwipeComplete={() => setModalVisible(false)}
      swipeDirection={title ? undefined : ["down"]}
      style={styles.modal}
      backdropOpacity={0.5}
      animationIn="slideInUp"
      animationOut="slideOutDown"
    >
      <View style={styles.modalContainer}>
        {title ? (
          <View style={styles.header}>
            <View style={styles.titleContainer}>
              <Text size={4} boldness={2} lightness={5}>
                {title}
              </Text>
            </View>
            <View style={styles.closeButtonContainer}>
              <NavButton
                iconName="close"
                onPress={() => setModalVisible(false)}
              />
            </View>
          </View>
        ) : (
          <View style={styles.handle} />
        )}
        {maxHeight ? (
          <ScrollView
            style={[styles.scrollView, { maxHeight }]}
            showsVerticalScrollIndicator={false}
            bounces={false}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.modalContent}>{children}</View>
          </ScrollView>
        ) : (
          <View style={styles.modalContent}>{children}</View>
        )}
      </View>
    </RNModal>
  );
};

const styles = StyleSheet.create({
  modal: {
    justifyContent: "flex-end",
    margin: 0,
  },
  modalContainer: {
    backgroundColor: Colors.gray0,
    borderTopLeftRadius: Borders.radius.lg,
    borderTopRightRadius: Borders.radius.lg,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: Spacings.lg,
    paddingBottom: Spacings.lg,
    paddingHorizontal: Spacings.sm,
    position: "relative",
  },
  titleContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  closeButtonContainer: {
    position: "absolute",
    right: Spacings.md,
  },
  scrollView: {
    // flex: 1,
    paddingBottom: Spacings.lg, // Safe area bottom
  },
  handle: {
    width: 50,
    height: 4,
    backgroundColor: Texts.color.lightest,
    borderRadius: Borders.radius.sm,
    alignSelf: "center",
    marginTop: Spacings.sm,
    marginBottom: Spacings.lg,
  },
  modalContent: {
    paddingHorizontal: Spacings.lg,
    paddingBottom: Spacings.lg,
    maxHeight: "90%",
  },
});
