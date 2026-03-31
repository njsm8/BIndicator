import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../data/theme';
import { purpleLineStations, getLineColor } from '../data/stations';

const CURRENT_STATION_INDEX = 1; // KSR Station is "current"

export default function MetroTrackerScreen({ navigation }: any) {
  const [selectedLine, setSelectedLine] = useState<'purple' | 'green'>('purple');
  const lineColor = getLineColor(selectedLine);

  // Show a subset of stations for the tracker view
  const trackerStations = purpleLineStations.slice(12, 23); // Magadi Road to Whitefield

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Back */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>{'<'} BACK_TO_MENU_</Text>
        </TouchableOpacity>

        {/* Header */}
        <Text style={[styles.lineTitle, { color: lineColor }]}>
          {selectedLine.toUpperCase()} LINE
        </Text>
        <Text style={styles.routeSubtitle}>KSR STATION → WHITEFIELD</Text>

        {/* Line Selector */}
        <View style={styles.lineTabs}>
          {(['purple', 'green'] as const).map((line) => (
            <TouchableOpacity
              key={line}
              style={[
                styles.lineTab,
                selectedLine === line && { borderBottomColor: getLineColor(line), borderBottomWidth: 2 },
              ]}
              onPress={() => setSelectedLine(line)}
            >
              <Text
                style={[
                  styles.lineTabText,
                  { color: selectedLine === line ? getLineColor(line) : COLORS.secondary },
                ]}
              >
                {line.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Next Train Card */}
        <View style={[styles.nextTrainCard, { borderLeftColor: lineColor }]}>
          <View>
            <Text style={styles.nextTrainLabel}>NEXT TRAIN</Text>
            <Text style={styles.nextTrainTime}>04 MINS AWAY</Text>
          </View>
          <View style={styles.liveBadge}>
            <View style={styles.liveGreenDot} />
            <Text style={styles.liveText}>LIVE</Text>
          </View>
        </View>

        {/* Station Timeline */}
        <View style={styles.timeline}>
          {trackerStations.map((station, index) => {
            const isPassed = index < CURRENT_STATION_INDEX;
            const isCurrent = index === CURRENT_STATION_INDEX;
            const isUpcoming = index > CURRENT_STATION_INDEX;
            const eta = isUpcoming ? (index - CURRENT_STATION_INDEX) * 3 + 1 : 0;

            return (
              <View key={station.id} style={styles.stationRow}>
                {/* Timeline Line & Dot */}
                <View style={styles.timelineLeft}>
                  {index > 0 && (
                    <View
                      style={[
                        styles.timelineLine,
                        {
                          backgroundColor: isPassed || isCurrent
                            ? lineColor
                            : 'rgba(155,89,182,0.3)',
                        },
                      ]}
                    />
                  )}
                  <View
                    style={[
                      styles.timelineDot,
                      {
                        backgroundColor: isCurrent ? lineColor : 'transparent',
                        borderColor: isPassed ? COLORS.secondary : lineColor,
                        borderWidth: isCurrent ? 0 : 2,
                        width: isCurrent ? 16 : 12,
                        height: isCurrent ? 16 : 12,
                      },
                    ]}
                  />
                  {index < trackerStations.length - 1 && (
                    <View
                      style={[
                        styles.timelineLineBottom,
                        {
                          backgroundColor: isPassed
                            ? lineColor
                            : 'rgba(155,89,182,0.3)',
                        },
                      ]}
                    />
                  )}
                </View>

                {/* Station Info */}
                <View style={styles.stationInfo}>
                  <Text
                    style={[
                      styles.stationName,
                      isPassed && styles.stationPassed,
                      isCurrent && styles.stationCurrent,
                    ]}
                  >
                    {station.name}
                  </Text>
                  <Text style={styles.stationSub}>
                    {isPassed && `DEPARTED ${14}:0${index}`}
                    {isCurrent && 'CURRENT STOP'}
                    {isUpcoming && (station.landmark || `${(index - CURRENT_STATION_INDEX) * 1.5 + 1.2} KM AWAY`)}
                    {station.interchange && `\nINTERCHANGE: ${station.interchange.toUpperCase()}`}
                  </Text>
                </View>

                {/* Right Badge */}
                <View style={styles.stationRight}>
                  {isPassed && (
                    <View style={styles.passedBadge}>
                      <Text style={styles.passedText}>PASSED</Text>
                      <Text style={styles.platformText}>{station.platform}</Text>
                    </View>
                  )}
                  {isCurrent && (
                    <View style={[styles.arrivingBadge, { borderColor: lineColor }]}>
                      <Text style={[styles.arrivingText, { color: lineColor }]}>ARRIVING</Text>
                      <Text style={styles.platformText}>{station.platform}</Text>
                    </View>
                  )}
                  {isUpcoming && (
                    <View style={styles.etaBadge}>
                      <Text style={styles.etaText}>{String(eta).padStart(2, '0')} MIN</Text>
                      <Text style={styles.platformText}>{station.platform}</Text>
                    </View>
                  )}
                </View>
              </View>
            );
          })}
        </View>

        {/* Watermark */}
        <Text style={[styles.watermark, { color: `${lineColor}08` }]}>PURP</Text>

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
  lineTitle: {
    fontSize: 36,
    fontWeight: '900',
    fontFamily: 'SpaceMono',
    letterSpacing: 2,
    marginTop: 4,
  },
  routeSubtitle: {
    color: COLORS.secondary,
    fontSize: 12,
    fontFamily: 'SpaceMono',
    letterSpacing: 1,
    marginTop: 4,
    marginBottom: 16,
  },
  lineTabs: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 20,
  },
  lineTab: {
    paddingBottom: 8,
    paddingHorizontal: 4,
  },
  lineTabText: {
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
    letterSpacing: 1,
  },
  nextTrainCard: {
    backgroundColor: COLORS.card,
    borderRadius: 8,
    padding: 16,
    borderLeftWidth: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  nextTrainLabel: {
    color: COLORS.secondary,
    fontSize: 11,
    fontFamily: 'SpaceMono',
    letterSpacing: 1,
  },
  nextTrainTime: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '900',
    fontFamily: 'SpaceMono',
    marginTop: 4,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  liveGreenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.metro.green,
  },
  liveText: {
    color: COLORS.metro.green,
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
  },
  timeline: {
    marginLeft: 4,
  },
  stationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 72,
  },
  timelineLeft: {
    width: 24,
    alignItems: 'center',
    position: 'relative',
    height: '100%',
    justifyContent: 'center',
  },
  timelineLine: {
    position: 'absolute',
    top: 0,
    width: 3,
    height: '50%',
  },
  timelineLineBottom: {
    position: 'absolute',
    bottom: 0,
    width: 3,
    height: '50%',
  },
  timelineDot: {
    borderRadius: 10,
    zIndex: 1,
  },
  stationInfo: {
    flex: 1,
    paddingLeft: 16,
    paddingVertical: 12,
  },
  stationName: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
    letterSpacing: 0.5,
  },
  stationPassed: {
    color: COLORS.secondary,
  },
  stationCurrent: {
    color: COLORS.white,
  },
  stationSub: {
    color: COLORS.secondary,
    fontSize: 10,
    fontFamily: 'SpaceMono',
    marginTop: 2,
    letterSpacing: 0.5,
  },
  stationRight: {
    alignItems: 'flex-end',
    minWidth: 80,
  },
  passedBadge: {
    alignItems: 'flex-end',
  },
  passedText: {
    color: COLORS.secondary,
    fontSize: 10,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
    letterSpacing: 0.5,
  },
  arrivingBadge: {
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignItems: 'flex-end',
  },
  arrivingText: {
    fontSize: 10,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
    letterSpacing: 0.5,
  },
  etaBadge: {
    alignItems: 'flex-end',
  },
  etaText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
  },
  platformText: {
    color: COLORS.secondary,
    fontSize: 9,
    fontFamily: 'SpaceMono',
    marginTop: 2,
    letterSpacing: 0.5,
  },
  watermark: {
    position: 'absolute',
    bottom: 80,
    right: -20,
    fontSize: 100,
    fontWeight: '900',
    letterSpacing: 12,
    fontFamily: 'SpaceMono',
  },
});
