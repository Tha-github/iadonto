import { googleAdsConfig } from "@/utils/google-ads";

export const googleAds = googleAdsConfig(process.env.GOOGLE_ADS_ID, process.env.GOOGLE_ADS_CONVERSION_LABEL);
