import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Button, ErrorText, Input } from '@/components/ui';
import { COLLECTOR_TYPES, Colors, Spacing } from '@/constants/theme';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';
import type { CollectorType, Interest } from '@/types/supabase';

export default function OnboardingScreen() {
  const { user, refreshProfile } = useAuth();
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [collectorType, setCollectorType] = useState<CollectorType | null>(null);
  const [interests, setInterests] = useState<Interest[]>([]);
  const [selectedInterestIds, setSelectedInterestIds] = useState<string[]>([]);
  const [loadingInterests, setLoadingInterests] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadInterests() {
      const { data, error: fetchError } = await supabase
        .from('interests')
        .select('*')
        .order('label');

      if (fetchError) {
        setError(fetchError.message);
      } else {
        setInterests(data ?? []);
      }
      setLoadingInterests(false);
    }

    loadInterests();
  }, []);

  function toggleInterest(interestId: string) {
    setSelectedInterestIds((current) =>
      current.includes(interestId)
        ? current.filter((id) => id !== interestId)
        : [...current, interestId]
    );
  }

  const canSubmit =
    username.trim().length >= 3 &&
    collectorType !== null &&
    selectedInterestIds.length > 0 &&
    !submitting;

  async function handleComplete() {
    if (!user || !collectorType) return;

    setError(null);
    setSubmitting(true);

    const normalizedUsername = username.trim().toLowerCase();

    const { error: profileError } = await supabase.from('profiles').insert({
      id: user.id,
      username: normalizedUsername,
      display_name: displayName.trim() || null,
      collector_type: collectorType,
    });

    if (profileError) {
      setSubmitting(false);
      setError(profileError.message);
      return;
    }

    const profileInterests = selectedInterestIds.map((interestId) => ({
      profile_id: user.id,
      interest_id: interestId,
    }));

    const { error: interestsError } = await supabase
      .from('profile_interests')
      .insert(profileInterests);

    setSubmitting(false);

    if (interestsError) {
      setError(interestsError.message);
      return;
    }

    await refreshProfile();
    router.replace('/(tabs)');
  }

  if (!user) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Welcome to Janie</Text>
      <Text style={styles.subtitle}>
        Tell us about yourself so we can connect you with fellow collectors.
      </Text>

      <ErrorText message={error} />

      <Text style={styles.label}>Username</Text>
      <Input
        placeholder="yourname"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
        autoCorrect={false}
      />

      <Text style={styles.label}>Display name (optional)</Text>
      <Input
        placeholder="How you'd like to appear"
        value={displayName}
        onChangeText={setDisplayName}
        autoCapitalize="words"
      />

      <Text style={styles.label}>Collector type</Text>
      <View style={styles.chipGrid}>
        {COLLECTOR_TYPES.map((type) => {
          const selected = collectorType === type.value;
          return (
            <Pressable
              key={type.value}
              style={[styles.chip, selected && styles.chipSelected]}
              onPress={() => setCollectorType(type.value)}
            >
              <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                {type.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.label}>Interests</Text>
      {loadingInterests ? (
        <ActivityIndicator color={Colors.primary} style={styles.loader} />
      ) : (
        <View style={styles.chipGrid}>
          {interests.map((interest) => {
            const selected = selectedInterestIds.includes(interest.id);
            return (
              <Pressable
                key={interest.id}
                style={[styles.chip, selected && styles.chipSelected]}
                onPress={() => toggleInterest(interest.id)}
              >
                <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                  {interest.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      )}

      <Button
        title="Complete Setup"
        onPress={handleComplete}
        disabled={!canSubmit}
        loading={submitting}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Spacing.lg,
    paddingBottom: Spacing.xl * 2,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
    lineHeight: 22,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.sm,
    marginTop: Spacing.sm,
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  chip: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 20,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surface,
  },
  chipSelected: {
    backgroundColor: Colors.selected,
    borderColor: Colors.selected,
  },
  chipText: {
    color: Colors.text,
    fontSize: 14,
  },
  chipTextSelected: {
    color: Colors.selectedText,
  },
  loader: {
    marginVertical: Spacing.md,
  },
});
