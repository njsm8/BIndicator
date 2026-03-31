import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../data/theme';
import { cityEvents, CityEvent } from '../data/events';

const CATEGORIES = ['ALL CATEGORIES', 'TECH', 'MUSIC', 'COMEDY', 'THEATRE', 'FOOD'];

const DATES = [
  { day: 'MON', date: 14 },
  { day: 'TUE', date: 15 },
  { day: 'WED', date: 16 },
  { day: 'THU', date: 17 },
];

export default function CityEventsScreen({ navigation }: any) {
  const [selectedCategory, setSelectedCategory] = useState('ALL CATEGORIES');
  const [selectedDate, setSelectedDate] = useState(14);

  const filteredEvents = cityEvents.filter((event) => {
    const eventDate = new Date(event.date).getDate();
    const matchesDate = eventDate === selectedDate;
    const matchesCat =
      selectedCategory === 'ALL CATEGORIES' || event.category === selectedCategory;
    return matchesDate && matchesCat;
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>← HOME</Text>
        </TouchableOpacity>

        <Text style={styles.title}>CITY{'\n'}EVENTS</Text>

        {/* Category Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.catScroll}
        >
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.catTab, selectedCategory === cat && styles.catTabActive]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text
                style={[
                  styles.catText,
                  selectedCategory === cat && styles.catTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Date Picker */}
        <View style={styles.datePicker}>
          {DATES.map((d) => (
            <TouchableOpacity
              key={d.date}
              style={[styles.dateCard, selectedDate === d.date && styles.dateCardActive]}
              onPress={() => setSelectedDate(d.date)}
            >
              <Text
                style={[
                  styles.dateDay,
                  selectedDate === d.date && styles.dateDayActive,
                ]}
              >
                {d.day}
              </Text>
              <Text
                style={[
                  styles.dateNum,
                  selectedDate === d.date && styles.dateNumActive,
                ]}
              >
                {d.date}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Events */}
        <Text style={styles.sectionLabel}>HAPPENING TODAY</Text>

        {filteredEvents.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>NO EVENTS FOUND_</Text>
          </View>
        )}

        {filteredEvents.map((event) => (
          <View key={event.id} style={styles.eventCard}>
            <View style={[styles.eventLine, { backgroundColor: event.color }]} />
            <View style={styles.eventContent}>
              <View style={styles.eventHeader}>
                <View style={[styles.catBadge, { backgroundColor: event.color + '30', borderColor: event.color }]}>
                  <Text style={[styles.catBadgeText, { color: event.color }]}>
                    {event.category}
                  </Text>
                </View>
                <Text style={styles.eventTime}>{event.time}</Text>
              </View>
              <Text style={styles.eventName}>{event.name}</Text>
              <Text style={styles.eventVenue}>◉ {event.venue}</Text>
              <View style={styles.eventFooter}>
                <Text style={styles.eventPrice}>{event.price}</Text>
                <TouchableOpacity>
                  <Text style={styles.eventCta}>{event.cta}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scroll: {
    flex: 1,
    paddingHorizontal: 20,
  },
  backBtn: {
    paddingVertical: 12,
  },
  backText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
    letterSpacing: 1,
  },
  title: {
    color: COLORS.primary,
    fontSize: 36,
    fontWeight: '900',
    fontFamily: 'SpaceMono',
    letterSpacing: 2,
    lineHeight: 40,
    marginBottom: 16,
  },
  catScroll: {
    marginBottom: 16,
  },
  catTab: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: 8,
  },
  catTabActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  catText: {
    color: COLORS.secondary,
    fontSize: 10,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
    letterSpacing: 0.5,
  },
  catTextActive: {
    color: COLORS.bg,
  },
  datePicker: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  dateCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  dateCardActive: {
    borderColor: COLORS.primary,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primary,
  },
  dateDay: {
    color: COLORS.secondary,
    fontSize: 10,
    fontFamily: 'SpaceMono',
    letterSpacing: 1,
    marginBottom: 4,
  },
  dateDayActive: {
    color: COLORS.white,
  },
  dateNum: {
    color: COLORS.secondary,
    fontSize: 18,
    fontWeight: '900',
    fontFamily: 'SpaceMono',
  },
  dateNumActive: {
    color: COLORS.white,
  },
  sectionLabel: {
    color: COLORS.secondary,
    fontSize: 11,
    fontFamily: 'SpaceMono',
    letterSpacing: 2,
    marginBottom: 16,
  },
  emptyState: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: COLORS.secondary,
    fontSize: 14,
    fontFamily: 'SpaceMono',
  },
  eventCard: {
    backgroundColor: COLORS.card,
    borderRadius: 10,
    marginBottom: 12,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  eventLine: {
    width: 4,
  },
  eventContent: {
    flex: 1,
    padding: 16,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  catBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    borderWidth: 1,
  },
  catBadgeText: {
    fontSize: 9,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
    letterSpacing: 0.5,
  },
  eventTime: {
    color: COLORS.primary,
    fontSize: 11,
    fontFamily: 'SpaceMono',
  },
  eventName: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '900',
    fontFamily: 'SpaceMono',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  eventVenue: {
    color: COLORS.secondary,
    fontSize: 11,
    fontFamily: 'SpaceMono',
    marginBottom: 12,
  },
  eventFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eventPrice: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
  },
  eventCta: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
    letterSpacing: 1,
  },
});
