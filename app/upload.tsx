import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Alert } from 'react-native';
import { Camera, Upload, X, Crop, RotateCw, Zap } from 'lucide-react-native';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '../src/context/ThemeContext';
import { Card } from '../src/components/Card';
import { Button } from '../src/components/Button';
import { ProgressIndicator } from '../src/components/ProgressIndicator';
import { Stack } from '../src/components/Layout/Stack';
import { Grid } from '../src/components/Layout/Grid';
import { SkeletonLoader } from '../src/components/SkeletonLoader';
import { receiptScanner } from '../src/features/receipt/receiptScanner';

export default function UploadScreen() {
  const { theme } = useTheme();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [scanOptions, setScanOptions] = useState({
    autoRotate: true,
    enhanceContrast: true,
    cropReceipt: false,
  });

  const steps = ['Upload', 'Process', 'Assign', 'Split'];
  const currentStep = selectedImage ? (isProcessing ? 1 : 2) : 0;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.surface,
    },
    header: {
      backgroundColor: theme.colors.background,
      paddingTop: 60,
      paddingHorizontal: theme.spacing.md,
      paddingBottom: theme.spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    title: {
      fontSize: 24,
      fontWeight: '600',
      color: theme.colors.text,
    },
    closeButton: {
      padding: theme.spacing.sm,
    },
    content: {
      flex: 1,
      padding: theme.spacing.md,
      paddingBottom: theme.spacing.xl,
    },
    uploadCard: {
      alignItems: 'center',
      paddingVertical: theme.spacing.xl,
      marginBottom: theme.spacing.lg,
    },
    uploadIcon: {
      marginBottom: theme.spacing.md,
    },
    uploadTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: theme.colors.text,
      marginBottom: theme.spacing.sm,
    },
    uploadSubtitle: {
      fontSize: 14,
      color: theme.colors.textSecondary,
      textAlign: 'center',
      lineHeight: 20,
    },
    buttonContainer: {
      gap: theme.spacing.md,
      marginTop: theme.spacing.lg,
    },
    imagePreview: {
      width: '100%',
      height: 300,
      borderRadius: theme.borderRadius.md,
      marginBottom: theme.spacing.lg,
    },
    processingContainer: {
      padding: theme.spacing.lg,
      alignItems: 'center',
    },
    optionsContainer: {
      marginBottom: theme.spacing.lg,
    },
    optionsTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: theme.colors.text,
      marginBottom: theme.spacing.md,
    },
    optionButton: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      borderRadius: theme.borderRadius.md,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.background,
      gap: theme.spacing.xs,
    },
    optionButtonActive: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary,
    },
    optionButtonText: {
      fontSize: 12,
      fontWeight: '500',
      color: theme.colors.text,
    },
    optionButtonTextActive: {
      color: theme.colors.textInverse,
    },
    processingText: {
      fontSize: 16,
      color: theme.colors.primary,
      textAlign: 'center',
      marginTop: theme.spacing.md,
    },
  });

  const requestCameraPermission = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Camera permission is required to take photos');
      return false;
    }
    return true;
  };

  const requestMediaLibraryPermission = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Photo library permission is required to select photos');
      return false;
    }
    return true;
  };

  const takePhoto = async () => {
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) return;

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const pickImage = async () => {
    const hasPermission = await requestMediaLibraryPermission();
    if (!hasPermission) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const processImage = async () => {
    if (!selectedImage) return;

    setIsProcessing(true);
    
    try {
      // Use advanced receipt scanner
      const result = await receiptScanner.scanReceipt(selectedImage, scanOptions);
      
      // Validate scan quality
      const validation = receiptScanner.validateScanQuality(result);
      
      if (!validation.isValid) {
        Alert.alert(
          'Scan Quality Issues',
          validation.issues.join('\n') + '\n\nSuggestions:\n' + validation.suggestions.join('\n'),
          [
            { text: 'Retry', onPress: () => setIsProcessing(false) },
            { text: 'Continue Anyway', onPress: () => navigateToAssign() }
          ]
        );
        return;
      }
      
      navigateToAssign();
    } catch (error) {
      Alert.alert('Processing Failed', 'Failed to process the receipt. Please try again.');
      setIsProcessing(false);
    }
  };
  
  const navigateToAssign = () => {
    
    setIsProcessing(false);
    
    // Navigate to assign screen with the image
    router.push({
      pathname: '/assign',
      params: { imageUri: selectedImage }
    });
  };

  const toggleOption = (option: keyof typeof scanOptions) => {
    setScanOptions(prev => ({
      ...prev,
      [option]: !prev[option],
    }));
  };
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Upload Bill</Text>
        <Button
          label=""
          onPress={() => router.back()}
          variant="ghost"
          style={styles.closeButton}
        />
      </View>

      <View style={styles.content}>
        {/* Progress Indicator */}
        <ProgressIndicator steps={steps} currentStep={currentStep} />
        
        {selectedImage ? (
          <>
            <Card>
              <Image source={{ uri: selectedImage }} style={styles.imagePreview} />
            </Card>
            
            {/* Scan Options */}
            <View style={styles.optionsContainer}>
              <Text style={styles.optionsTitle}>Scan Options</Text>
              <Grid columns={3} spacing="sm">
                <TouchableOpacity
                  style={[
                    styles.optionButton,
                    scanOptions.autoRotate && styles.optionButtonActive
                  ]}
                  onPress={() => toggleOption('autoRotate')}
                >
                  <RotateCw size={16} color={scanOptions.autoRotate ? theme.colors.textInverse : theme.colors.text} />
                  <Text style={[
                    styles.optionButtonText,
                    scanOptions.autoRotate && styles.optionButtonTextActive
                  ]}>Auto Rotate</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[
                    styles.optionButton,
                    scanOptions.enhanceContrast && styles.optionButtonActive
                  ]}
                  onPress={() => toggleOption('enhanceContrast')}
                >
                  <Zap size={16} color={scanOptions.enhanceContrast ? theme.colors.textInverse : theme.colors.text} />
                  <Text style={[
                    styles.optionButtonText,
                    scanOptions.enhanceContrast && styles.optionButtonTextActive
                  ]}>Enhance</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[
                    styles.optionButton,
                    scanOptions.cropReceipt && styles.optionButtonActive
                  ]}
                  onPress={() => toggleOption('cropReceipt')}
                >
                  <Crop size={16} color={scanOptions.cropReceipt ? theme.colors.textInverse : theme.colors.text} />
                  <Text style={[
                    styles.optionButtonText,
                    scanOptions.cropReceipt && styles.optionButtonTextActive
                  ]}>Auto Crop</Text>
                </TouchableOpacity>
              </Grid>
            </View>
            
            {isProcessing && (
              <Card style={styles.processingContainer}>
                <SkeletonLoader width="60%" height={20} style={{ marginBottom: theme.spacing.md }} />
                <SkeletonLoader width="80%" height={16} style={{ marginBottom: theme.spacing.sm }} />
                <SkeletonLoader width="40%" height={16} />
              </Card>
            )}
            
            <Stack spacing="md">
              <Button
                label={isProcessing ? "Scanning Receipt..." : "Scan Receipt"}
                onPress={processImage}
                loading={isProcessing}
                testID="process-image-button"
              />
              <Button
                label="Take Another Photo"
                onPress={() => setSelectedImage(null)}
                variant="secondary"
                testID="retake-photo-button"
              />
            </Stack>
            
            {isProcessing && (
              <Text style={styles.processingText}>
                Using advanced AI to scan your receipt...
              </Text>
            )}
          </>
        ) : (
          <Card style={styles.uploadCard}>
            <View style={styles.uploadIcon}>
              <Upload size={48} color={theme.colors.textSecondary} />
            </View>
            <Text style={styles.uploadTitle}>Upload Your Bill</Text>
            <Text style={styles.uploadSubtitle}>
              Take a photo or select an image from your gallery. Our advanced AI will automatically extract items, amounts, and merchant details.
            </Text>
            
            <Stack spacing="md">
              <Button
                label="Take Photo"
                onPress={takePhoto}
                testID="take-photo-button"
              />
              <Button
                label="Choose from Gallery"
                onPress={pickImage}
                variant="secondary"
                testID="choose-photo-button"
              />
            </Stack>
          </Card>
        )}
      </View>
    </View>
  );
}