import { Colors, Texts } from "@/constants/theme";
import { Text as RNText, TouchableOpacity } from "react-native";
import Toast, {
  BaseToast,
  ErrorToast,
  InfoToast,
} from "react-native-toast-message";

import React from "react";

export type ToastType = "success" | "error" | "info";
export type ToastPosition = "top" | "bottom";

export interface ToastOptions {
  type?: ToastType;
  text1?: string;
  text2?: string;
  position?: ToastPosition;
  visibilityTime?: number;
  autoHide?: boolean;
  topOffset?: number;
  bottomOffset?: number;
  onShow?: () => void;
  onHide?: () => void;
  onPress?: () => void;
  showCloseButton?: boolean;
  showAccent?: boolean;
}

// Close button component
const CloseButton = () => (
  <TouchableOpacity
    onPress={() => Toast.hide()}
    style={{ justifyContent: "center", paddingRight: 10 }}
  >
    <RNText style={{ fontSize: 20, color: Texts.color.light }}>✕</RNText>
  </TouchableOpacity>
);

// Helper to conditionally render close button
const renderCloseButton = (showCloseButton?: boolean) => {
  if (!showCloseButton) return undefined;
  return CloseButton;
};

export const showToast = ({
  type = "success",
  text1 = "",
  text2 = "",
  position = "top",
  visibilityTime,
  autoHide = true,
  topOffset = 40,
  bottomOffset = 40,
  onShow,
  onHide,
  onPress,
  showCloseButton,
  showAccent,
}: ToastOptions = {}) => {
  Toast.show({
    type,
    text1,
    text2,
    position,
    visibilityTime,
    autoHide,
    topOffset,
    bottomOffset,
    onShow,
    onHide,
    onPress,
    props: {
      showCloseButton,
      showAccent,
    },
  });
};

export const hideToast = () => {
  Toast.hide();
};

// Toast component props
export interface ToastComponentProps {
  defaultShowAccent?: boolean;
  defaultShowCloseButton?: boolean;
  defaultVisibilityTime?: number;
}

export const ToastComponent = ({
  defaultShowAccent = true,
  defaultShowCloseButton = true,
  defaultVisibilityTime = 4000,
}: ToastComponentProps = {}) => {
  const createToastStyle = (
    type: "success" | "error" | "info",
    showAccent: boolean
  ) => ({
    borderLeftColor: showAccent
      ? type === "error"
        ? Colors.error
        : Colors.primary
      : "transparent",
    borderLeftWidth: showAccent ? 5 : 0,
  });

  const textStyles = {
    text1Style: {
      fontSize: 16,
      fontWeight: "600" as const,
    },
    text2Style: {
      fontSize: 14,
    },
  };

  const contentStyle = {
    contentContainerStyle: {
      paddingHorizontal: 15,
    },
  };

  const customConfig = {
    success: (props: any) => (
      <BaseToast
        {...props}
        style={createToastStyle(
          "success",
          props.props?.showAccent ?? defaultShowAccent
        )}
        {...contentStyle}
        {...textStyles}
        renderTrailingIcon={renderCloseButton(
          props.props?.showCloseButton ?? defaultShowCloseButton
        )}
      />
    ),
    error: (props: any) => (
      <ErrorToast
        {...props}
        style={createToastStyle(
          "error",
          props.props?.showAccent ?? defaultShowAccent
        )}
        {...contentStyle}
        {...textStyles}
        renderTrailingIcon={renderCloseButton(
          props.props?.showCloseButton ?? defaultShowCloseButton
        )}
      />
    ),
    info: (props: any) => (
      <InfoToast
        {...props}
        style={createToastStyle(
          "info",
          props.props?.showAccent ?? defaultShowAccent
        )}
        {...contentStyle}
        {...textStyles}
        renderTrailingIcon={renderCloseButton(
          props.props?.showCloseButton ?? defaultShowCloseButton
        )}
      />
    ),
  };

  return <Toast config={customConfig} visibilityTime={defaultVisibilityTime} />;
};
