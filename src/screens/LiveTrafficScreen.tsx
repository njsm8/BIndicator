import React from 'react';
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
import { trafficIncidents, criticalAlert } from '../data/traffic';

export default function LiveTrafficScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>← MAIN_MENU</Text>
        </TouchableOpacity>

        <Text style={styles.title}>LIVE{'\n'}TRAFFIC</Text>

        {/* Critical Alert */}
        <View style={styles.alertBanner}>
          <Text style={styles.alertText}>
            <Text style={styles.alertLabel}>CRITICAL: </Text>
            {criticalAlert.replace('CRITICAL: ', '')}
          </Text>
        </View>

        {/* Map Placeholder */}
        <Text style={styles.sectionLabel}>HOTSPOTS_MAP</Text>
        <View style={styles.mapPlaceholder}>
          <View style={styles.mapLine} />
          <Text style={styles.mapText}>LIVE_MAP_RENDER.JSX</Text>
        </View>

        {/* Incidents */}
        <Text style={styles.sectionLabel}>ACTIVE_INCIDENTS</Text>

        {trafficIncidents.map((incident) => (
          <View key={incident.id} style={styles.incidentCard}>
            <View
              style={[
                styles.impactBadge,
                {
                  backgroundColor:
                    incident.impact === 'HIGH IMPACT'
                      ? COLORS.bmtc
                      : incident.impact === 'MEDIUM'
                      ? COLORS.auto
                      : COLORS.metro.green,
                },
              ]}
            >
              <Text style={styles.impactText}>{incident.impact}</Text>
            </View>
            <Text style={styles.incidentLocation}>{incident.location}</Text>
            <Text style={styles.incidentDesc}>{incident.description}</Text>
            <View style={styles.incidentFooter}>
              <Text style={styles.speedText}>SPEED: {incident.speed} KM/H</Text>
              <Text style={styles.updatedText}>UPDATED: {incident.updatedAgo}</Text>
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
    color: COLORS.bmtc,
    fontSize: 36,
    fontWeight: '900',
    fontFamily: 'SpaceMono',
    letterSpacing: 2,
    lineHeight: 40,
    marginBottom: 16,
  },
  alertBanner: {
    backgroundColor: COLORS.card,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
    borderRadius: 8,
    padding: 14,
    marginBottom: 20,
  },
  alertLabel: {
    color: COLORS.bmtc,
    fontWeight: '900',
    fontFamily: 'SpaceMono',
  },
  alertText: {
    color: COLORS.white,
    fontSize: 12,
    fontFamily: 'SpaceMono',
    lineHeight: 18,
  },
  sectionLabel: {
    color: COLORS.secondary,
    fontSize: 11,
    fontFamily: 'SpaceMono',
    letterSpacing: 2,
    marginBottom: 12,
  },
  mapPlaceholder: {
    backgroundColor: COLORS.card,
    borderRadius: 10,
    height: 120,
    marginBottom: 24,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  mapLine: {
    position: 'absolute',
    width: '120%',
    height: 3,
    backgroundColor: COLORS.bmtc,
    transform: [{ rotate: '-20deg' }],
  },
  mapText: {
    color: COLORS.secondary,
    fontSize: 11,
    fontFamily: 'SpaceMono',
    letterSpacing: 1,
  },
  incidentCard: {
    backgroundColor: COLORS.card,
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
  },
  impactBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    marginBottom: 8,
  },
  impactText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: '900',
    fontFamily: 'SpaceMono',
    letterSpacing: 0.5,
  },
  incidentLocation: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '900',
    fontFamily: 'SpaceMono',
    marginBottom: 6,
  },
  incidentDesc: {
    color: COLORS.secondary,
    fontSize: 11,
    fontFamily: 'SpaceMono',
    lineHeight: 16,
    marginBottom: 12,
  },
  incidentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  speedText: {
    color: COLORS.bmtc,
    fontSize: 10,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
  },
  updatedText: {
    color: COLORS.secondary,
    fontSize: 10,
    fontFamily: 'SpaceMono',
  },
});
