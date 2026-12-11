import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useMessages } from '../../l10n';
import { useAppColors } from '../../theme';

export function HomeScreen() {
  const colors = useAppColors();
  const { appName } = useMessages();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.avatar, { backgroundColor: colors.primaryContainer }]}>
          <MaterialIcons
            name="sentiment-very-satisfied"
            size={72}
            color={colors.onPrimaryContainer}
          />
        </View>
        <Text style={[styles.title, { color: colors.text }]}>{appName}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  avatar: {
    width: 112,
    height: 112,
    borderRadius: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginTop: 24,
    fontSize: 28,
    lineHeight: 36,
    textAlign: 'center',
  },
});
