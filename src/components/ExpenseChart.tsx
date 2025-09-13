import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LineChart, PieChart, BarChart } from 'react-native-chart-kit';
import { useTheme } from '../context/ThemeContext';

const screenWidth = Dimensions.get('window').width;

interface ExpenseData {
  labels: string[];
  datasets: Array<{
    data: number[];
    color?: (opacity: number) => string;
    strokeWidth?: number;
  }>;
}

interface CategoryData {
  name: string;
  amount: number;
  color: string;
  legendFontColor: string;
  legendFontSize: number;
}

interface ExpenseChartProps {
  type: 'line' | 'pie' | 'bar';
  data: ExpenseData | CategoryData[];
  title: string;
  testID?: string;
}

/**
 * Expense analytics chart component
 */
export function ExpenseChart({ type, data, title, testID }: ExpenseChartProps) {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      backgroundColor: theme.colors.background,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.md,
      marginBottom: theme.spacing.md,
    },
    title: {
      fontSize: 18,
      fontWeight: '600',
      color: theme.colors.text,
      marginBottom: theme.spacing.md,
      textAlign: 'center',
    },
    chartContainer: {
      alignItems: 'center',
    },
  });

  const chartConfig = {
    backgroundColor: theme.colors.chart.background,
    backgroundGradientFrom: theme.colors.chart.background,
    backgroundGradientTo: theme.colors.chart.background,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(107, 91, 255, ${opacity})`,
    labelColor: (opacity = 1) => theme.colors.text,
    style: {
      borderRadius: theme.borderRadius.md,
    },
    propsForDots: {
      r: '4',
      strokeWidth: '2',
      stroke: theme.colors.primary,
    },
    propsForBackgroundLines: {
      strokeDasharray: '',
      stroke: theme.colors.chart.grid,
      strokeWidth: 1,
    },
  };

  const renderChart = () => {
    switch (type) {
      case 'line':
        return (
          <LineChart
            data={data as ExpenseData}
            width={screenWidth - 64}
            height={220}
            chartConfig={chartConfig}
            bezier
            style={{
              marginVertical: 8,
              borderRadius: theme.borderRadius.md,
            }}
          />
        );
      case 'pie':
        return (
          <PieChart
            data={data as CategoryData[]}
            width={screenWidth - 64}
            height={220}
            chartConfig={chartConfig}
            accessor="amount"
            backgroundColor="transparent"
            paddingLeft="15"
            center={[10, 10]}
            absolute
          />
        );
      case 'bar':
        return (
          <BarChart
            data={data as ExpenseData}
            width={screenWidth - 64}
            height={220}
            chartConfig={chartConfig}
            verticalLabelRotation={30}
            style={{
              marginVertical: 8,
              borderRadius: theme.borderRadius.md,
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container} testID={testID}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.chartContainer}>
        {renderChart()}
      </View>
    </View>
  );
}