import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Primeira from './primeira';

export default function TabLayout() {

  return (
    <>
      <SafeAreaView>
        <Primeira/>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  
});