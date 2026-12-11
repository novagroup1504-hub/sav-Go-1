---
name: add-screen
description: Ajoute un nouvel écran React Native à l'app client ou livreur SAV GO avec le template TypeScript, les styles thème SAV et l'enregistrement dans le navigateur.
---

# Skill : Ajouter un écran React Native SAV GO

## Usage
/add-screen <app> <ScreenName> [stack]
Exemple : /add-screen client OrderDetailScreen orders

## Template d'écran
```typescript
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors, typography } from '@/constants/theme';
import type { RootStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, '<ScreenName>'>;

export function <ScreenName>({ navigation, route }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Titre</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    color: colors.text,
  },
});
```

## Après création
1. Créer le fichier dans apps/<app>/src/screens/<stack>/<ScreenName>.tsx
2. Ajouter le type dans navigation/types.ts
3. Enregistrer dans le navigateur approprié
4. Exporter depuis l'index du dossier
