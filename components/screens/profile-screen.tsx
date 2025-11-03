import { Colors, Spacings, Texts } from "@/constants/theme";
import { ScrollView, StyleSheet, Text } from "react-native";

import { Card } from "../reusable/card";
import { Carousel } from "../reusable/carousel";
import { LoadingSpinner } from "../reusable/loading-spinner";

interface CarouselItem {
  id: number;
  title: string;
  description: string;
}

const DEMO_DATA: CarouselItem[] = [
  {
    id: 1,
    title: "Card 1",
    description: "This is the first card in the carousel",
  },
  {
    id: 2,
    title: "Card 2",
    description: "This is the second card in the carousel",
  },
  {
    id: 3,
    title: "Card 3",
    description: "This is the third card in the carousel",
  },
  {
    id: 4,
    title: "Card 4",
    description: "This is the fourth card in the carousel",
  },
  {
    id: 5,
    title: "Card 5",
    description: "This is the fifth card in the carousel",
  },
];

export function ProfileScreen() {
  const renderCarouselItem = ({ item }: { item: CarouselItem }) => {
    return (
      <Card mode="primary" shadow={1} style={styles.card}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardDescription}>{item.description}</Text>
      </Card>
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <Text style={styles.heading}>Loading Spinner Demo</Text>
      <LoadingSpinner size={100} dotSize={14} />

      <Text style={[styles.heading, { marginTop: Spacings.xxl }]}>
        Carousel Demo
      </Text>
      <Carousel
        data={DEMO_DATA}
        renderItem={renderCarouselItem}
        height={150}
        showPagination={true}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.gray0,
  },
  contentContainer: {
    paddingTop: Spacings.xl,
    paddingBottom: Spacings.xl,
  },
  heading: {
    fontSize: Texts.fontSize.xl,
    fontWeight: Texts.fontWeight.bold,
    textAlign: "center",
    marginBottom: Spacings.lg,
    color: Texts.color.darkest,
  },
  card: {
    height: "100%",
  },
  cardTitle: {
    fontSize: Texts.fontSize.lg,
    fontWeight: Texts.fontWeight.bold,
    color: Texts.color.darkest,
    marginBottom: Spacings.sm,
  },
  cardDescription: {
    fontSize: Texts.fontSize.base,
    color: Texts.color.light,
    lineHeight: 22,
  },
});
