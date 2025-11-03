import { Colors, Spacings } from "@/constants/theme";
import { Dimensions, StyleSheet, View } from "react-native";
import RNCarousel, {
  ICarouselInstance,
  Pagination,
} from "react-native-reanimated-carousel";

import React from "react";
import { useSharedValue } from "react-native-reanimated";

const { width: screenWidth } = Dimensions.get("window");

export interface CarouselProps<T> {
  data: T[];
  renderItem: (item: { item: T; index: number }) => React.ReactElement;
  width?: number;
  height?: number;
  loop?: boolean;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showPagination?: boolean;
  onSnapToItem?: (index: number) => void;
  spacing?: number;
}

export function Carousel<T>({
  data,
  renderItem,
  width = screenWidth,
  height = 200,
  loop = false,
  autoPlay = false,
  autoPlayInterval = 3000,
  showPagination = true,
  onSnapToItem,
  spacing = 16,
}: CarouselProps<T>) {
  const progress = useSharedValue<number>(0);
  const ref = React.useRef<ICarouselInstance>(null);

  const handleProgressChange = (_: number, absoluteProgress: number) => {
    progress.value = absoluteProgress;
  };

  const handleSnapToItem = (index: number) => {
    onSnapToItem?.(index);
  };

  const renderItemWithSpacing = ({
    item,
    index,
  }: {
    item: T;
    index: number;
  }) => {
    return (
      <View style={{ paddingHorizontal: spacing / 2, paddingVertical: 8 }}>
        {renderItem({ item, index })}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <RNCarousel
        ref={ref}
        width={width}
        height={height}
        data={data}
        renderItem={renderItemWithSpacing}
        loop={loop}
        autoPlay={autoPlay}
        autoPlayInterval={autoPlayInterval}
        onProgressChange={handleProgressChange}
        onSnapToItem={handleSnapToItem}
      />
      {showPagination && (
        <Pagination.Basic
          progress={progress}
          data={data as any[]}
          dotStyle={styles.dot}
          activeDotStyle={styles.activeDot}
          containerStyle={styles.paginationContainer}
          horizontal
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  paginationContainer: {
    gap: Spacings.sm,
    marginTop: Spacings.xxs,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.gray300,
  },
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
});
