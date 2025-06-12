import React, { useEffect, useRef, useState } from "react";

// Types
interface MetalRates {
	gramPrice: { ask: number; bid: number };
	gramNineOneSix: { ask: number; bid: number };
	nineNineFive: { ask: number; bid: number };
	ouncePriceUsd: { ask: number; bid: number };
	tripleNinePointFive: { ask: number; bid: number };
	ttbPrice: { ask: number; bid: number };
	silverOuncePriceUsd: { ask: number; bid: number };
}

interface PriceChanges {
	bidPriceIncreased?: boolean;
	bidPriceDecreased?: boolean;
	askPriceIncreased?: boolean;
	askPriceDecreased?: boolean;
	silverBidPriceIncreased?: boolean;
	silverBidPriceDecreased?: boolean;
	silverAskPriceIncreased?: boolean;
	silverAskPriceDecreased?: boolean;
}

interface PriceCardProps {
	rates?: MetalRates | null;
	loading?: boolean;
}

// Shimmer Loader Component
const ShimmerLoader: React.FC<{ className?: string }> = (
	{ className = "" },
) => {
	return (
		<div
			className={`bg-gradient-to-r from-yellow-600 to-yellow-400 animate-pulse rounded ${className}`}
		>
		</div>
	);
};

const PriceCard: React.FC<PriceCardProps> = ({
	rates = null,
	loading = false,
}) => {
	const [displayedRates, setDisplayedRates] = useState<MetalRates | null>(
		null,
	);
	const liveRatesRef = useRef<MetalRates | null>(null);
	const [priceChanges, setPriceChanges] = useState<PriceChanges>({
		bidPriceIncreased: false,
		bidPriceDecreased: false,
		askPriceIncreased: false,
		askPriceDecreased: false,
		silverBidPriceIncreased: false,
		silverBidPriceDecreased: false,
		silverAskPriceIncreased: false,
		silverAskPriceDecreased: false,
	});

	const resetTimeoutRef = useRef<NodeJS.Timeout | null>(null);

	// Dummy data for demonstration
	const dummyRates: MetalRates = {
		gramPrice: { ask: 75.50, bid: 75.25 },
		gramNineOneSix: { ask: 69.20, bid: 68.95 },
		nineNineFive: { ask: 74.80, bid: 74.55 },
		ouncePriceUsd: { ask: 2347.50, bid: 2345.25 },
		tripleNinePointFive: { ask: 75.10, bid: 74.85 },
		ttbPrice: { ask: 73.90, bid: 73.65 },
		silverOuncePriceUsd: { ask: 31.25, bid: 31.15 },
	};

	// Use dummy data if no rates provided
	const currentRates = rates || dummyRates;

	// Update the ref with the latest rates
	useEffect(() => {
		if (currentRates) {
			liveRatesRef.current = currentRates;
		}
	}, [currentRates]);

	// Throttle UI updates
	useEffect(() => {
		const interval = setInterval(() => {
			if (liveRatesRef.current) {
				const newRates = liveRatesRef.current;

				// Compare new rates with displayed rates to detect changes
				if (displayedRates) {
					setPriceChanges({
						bidPriceIncreased:
							newRates.ouncePriceUsd
								?.bid >
								displayedRates
									.ouncePriceUsd
									?.bid,
						bidPriceDecreased:
							newRates.ouncePriceUsd
								?.bid <
								displayedRates
									.ouncePriceUsd
									?.bid,
						askPriceIncreased:
							newRates.ouncePriceUsd
								?.ask >
								displayedRates
									.ouncePriceUsd
									?.ask,
						askPriceDecreased:
							newRates.ouncePriceUsd
								?.ask <
								displayedRates
									.ouncePriceUsd
									?.ask,
						silverBidPriceIncreased:
							newRates.silverOuncePriceUsd
								?.bid >
								displayedRates
									.silverOuncePriceUsd
									?.bid,
						silverBidPriceDecreased:
							newRates.silverOuncePriceUsd
								?.bid <
								displayedRates
									.silverOuncePriceUsd
									?.bid,
						silverAskPriceIncreased:
							newRates.silverOuncePriceUsd
								?.ask >
								displayedRates
									.silverOuncePriceUsd
									?.ask,
						silverAskPriceDecreased:
							newRates.silverOuncePriceUsd
								?.ask <
								displayedRates
									.silverOuncePriceUsd
									?.ask,
					});

					// Clear any existing timeout before setting a new one
					if (resetTimeoutRef.current) {
						clearTimeout(
							resetTimeoutRef.current,
						);
					}

					// Reset price change indicators after 3.5 seconds
					resetTimeoutRef.current = setTimeout(
						() => {
							setPriceChanges({
								bidPriceIncreased:
									false,
								bidPriceDecreased:
									false,
								askPriceIncreased:
									false,
								askPriceDecreased:
									false,
								silverBidPriceIncreased:
									false,
								silverBidPriceDecreased:
									false,
								silverAskPriceIncreased:
									false,
								silverAskPriceDecreased:
									false,
							});
						},
						3500,
					);
				}

				// Update the displayed rates
				setDisplayedRates(newRates);
			}
		}, 100);

		return () => {
			clearInterval(interval);
			if (resetTimeoutRef.current) {
				clearTimeout(resetTimeoutRef.current);
			}
		};
	}, [displayedRates]);

	return (
		<div className="space-y-0">
			{/* Gold Card */}
			<div className="relative bg-gradient-to-r from-red-900 to-red-700 rounded-xl h-28 overflow-visible">
				{/* Background Image */}
				<div
					className="absolute inset-0 w-full h-full rounded-xl"
					style={{
						backgroundImage:
							`url('./assets/spiral.png')`,
						backgroundSize: "cover",
						backgroundPosition: "center",
						backgroundRepeat: "no-repeat",
					}}
				>
					{/* Overlay */}
					<div className="relative flex items-center justify-center h-full overflow-visible">
						{/* Gold OZ Title */}
						<div className="absolute -top-5 bg-yellow-500 px-4 py-2 rounded-xl">
							{!loading &&
									currentRates
										?.ouncePriceUsd
										?.bid
								? (
									<span className="text-red-800 font-bold text-sm">
										GOLD
										OZ
									</span>
								)
								: (
									<ShimmerLoader className="w-20 h-6" />
								)}
						</div>

						{/* Vertical Line */}
						<div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-16 bg-red-600">
						</div>

						{/* Price Container */}
						<div className="flex w-full">
							{/* BID Column */}
							<div className="flex-1 flex flex-col items-center">
								{!loading &&
										currentRates
											?.ouncePriceUsd
											?.bid
									? (
										<span className="text-yellow-300 text-sm font-medium mb-1">
											BID
										</span>
									)
									: (
										<ShimmerLoader className="w-24 h-5 mb-1" />
									)}
								<div
									className={`px-2 py-1 rounded ${
										priceChanges
												?.bidPriceIncreased
											? "bg-green-600"
											: priceChanges
													?.bidPriceDecreased
											? "bg-red-600"
											: ""
									}`}
								>
									{!loading &&
											currentRates
										? (
											<span
												className={`text-lg font-bold ${
													priceChanges
															?.bidPriceIncreased ||
														priceChanges
															?.bidPriceDecreased
														? "text-white"
														: "text-yellow-300"
												}`}
											>
												{currentRates
													?.ouncePriceUsd
													?.bid}
											</span>
										)
										: (
											<ShimmerLoader className="w-24 h-7" />
										)}
								</div>
							</div>

							{/* ASK Column */}
							<div className="flex-1 flex flex-col items-center">
								{!loading &&
										currentRates
											?.ouncePriceUsd
											?.ask
									? (
										<span className="text-yellow-300 text-sm font-medium mb-1">
											ASK
										</span>
									)
									: (
										<ShimmerLoader className="w-24 h-5 mb-1" />
									)}
								<div
									className={`px-2 py-1 rounded ${
										priceChanges
												?.askPriceIncreased
											? "bg-green-600"
											: priceChanges
													?.askPriceDecreased
											? "bg-red-600"
											: ""
									}`}
								>
									{!loading &&
											currentRates
										? (
											<span
												className={`text-lg font-bold ${
													priceChanges
															?.askPriceIncreased ||
														priceChanges
															?.askPriceDecreased
														? "text-white"
														: "text-yellow-300"
												}`}
											>
												{currentRates
													?.ouncePriceUsd
													?.ask}
											</span>
										)
										: (
											<ShimmerLoader className="w-24 h-7" />
										)}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Silver Card */}
			<div className="relative bg-gradient-to-r from-gray-400 to-gray-200 rounded-xl h-20 -mt-2 overflow-visible">
				{/* Background Image */}
				<div
					className="absolute inset-0 w-full h-full rounded-xl"
					style={{
						backgroundImage:
							`url('./assets/spiral.png')`,
						backgroundSize: "cover",
						backgroundPosition: "center",
						backgroundRepeat: "no-repeat",
					}}
				>
					{/* Overlay */}
					<div className="relative flex items-center justify-center h-full overflow-visible">
						{/* Silver OZ Title */}
						<div className="absolute -top-3 bg-red-800 px-3 py-1 rounded-xl">
							{!loading &&
									currentRates
										?.silverOuncePriceUsd
										?.bid
								? (
									<span className="text-white font-bold text-xs">
										SILVER
										OZ
									</span>
								)
								: (
									<ShimmerLoader className="w-16 h-4" />
								)}
						</div>

						{/* Vertical Line */}
						<div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-0.5 h-12 bg-gray-500">
						</div>

						{/* Price Container */}
						<div className="flex w-full">
							{/* BID Column */}
							<div className="flex-1 flex flex-col items-center">
								{!loading &&
										currentRates
											?.silverOuncePriceUsd
											?.bid
									? (
										<span className="text-gray-800 text-sm font-medium mb-1">
											BID
										</span>
									)
									: (
										<ShimmerLoader className="w-20 h-4 mb-1" />
									)}
								{!loading &&
										currentRates
									? (
										<span
											className={`text-lg font-bold ${
												priceChanges
														?.silverBidPriceIncreased
													? "text-green-600"
													: priceChanges
															?.silverBidPriceDecreased
													? "text-red-600"
													: "text-gray-800"
											}`}
										>
											{currentRates
												?.silverOuncePriceUsd
												?.bid}
										</span>
									)
									: (
										<ShimmerLoader className="w-20 h-6" />
									)}
							</div>

							{/* ASK Column */}
							<div className="flex-1 flex flex-col items-center">
								{!loading &&
										currentRates
											?.silverOuncePriceUsd
											?.ask
									? (
										<span className="text-gray-800 text-sm font-medium mb-1">
											ASK
										</span>
									)
									: (
										<ShimmerLoader className="w-20 h-4 mb-1" />
									)}
								{!loading &&
										currentRates
									? (
										<span
											className={`text-lg font-bold ${
												priceChanges
														?.silverAskPriceIncreased
													? "text-green-600"
													: priceChanges
															?.silverAskPriceDecreased
													? "text-red-600"
													: "text-gray-800"
											}`}
										>
											{currentRates
												?.silverOuncePriceUsd
												?.ask}
										</span>
									)
									: (
										<ShimmerLoader className="w-20 h-6" />
									)}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default PriceCard;
