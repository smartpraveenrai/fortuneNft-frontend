'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';

// Dynamic import (no SSR)
const HighchartsReact = dynamic(
    () => import('highcharts-react-official').then(mod => mod.default),
    {
        ssr: false,
        loading: () => <div className="dark:text-white text-jacarta-700">Loading chart...</div>
    }
);

// Generate Colors
const generateDistinctColors = (count) => {
    const colors = [];
    const hueStep = 360 / count;

    for (let i = 0; i < count; i++) {
        const hue = (i * hueStep) % 360;
        const saturation = 70 + Math.random() * 30;
        const lightness = 50 + Math.random() * 10;
        colors.push(`hsl(${hue}, ${saturation}%, ${lightness}%)`);
    }

    return colors;
};

const ProfileChart = ({
    data,
    powerLeg,
    otherLegsInfo,
    height = '100%',
}) => {
    const [Highcharts, setHighcharts] = useState(null);
    const [chartOptions, setChartOptions] = useState({
        chart: { type: 'pie' }
    });

    useEffect(() => {
        const loadHighcharts = async () => {
            try {
                const hc = await import("highcharts");
                await import("highcharts/highcharts-3d.js");
                await import("highcharts/modules/exporting.js");
                await import("highcharts/modules/accessibility.js");

                setHighcharts(hc.default);

                const allLegs = Array.isArray(data) ? data : data ? [data] : [];
                const colors = generateDistinctColors(allLegs.length);

                setChartOptions({
                    chart: {
                        type: 'pie',
                        backgroundColor: 'transparent',
                        options3d: {
                            enabled: true,
                            alpha: 45,
                            beta: 0,
                            depth: 60,
                            viewDistance: 25
                        }
                    },
                    title: {
                        text: '',
                        style: { color: '#8358ff' }
                    },
                    tooltip: {
                        pointFormat: '{series.name}: <b>{point.y:.2f} MTHT</b>'
                    },
                    plotOptions: {
                        pie: {
                            allowPointSelect: true,
                            cursor: 'pointer',
                            depth: 30,
                            innerSize: '0%',
                            dataLabels: {
                                enabled: true,
                                format: '<b>{point.name}</b><br>{point.y:.2f} MTHT',
                                style: {
                                    color: '#8358ff',
                                    fontSize: '11px',
                                    textOutline: 'none',
                                    fontWeight: 'normal'
                                },
                                distance: 20,
                                connectorColor: '#8358ff',
                                connectorWidth: 1,
                                connectorPadding: 5,
                                softConnector: false
                            }
                        }
                    },
                    series: [{
                        name: "Staking",
                        type: "pie",
                        data: allLegs.map((leg, index) => ({
                            name: `${leg.firstname} ${leg.lastname}`,
                            y: leg.amount ?? 0,
                            color: colors[index],
                        })),
                    }],
                    exporting: { enabled: false },
                    navigation: { buttonOptions: { enabled: false } },
                    credits: { enabled: false },
                    legend: {
                        enabled: allLegs.length > 10,
                        layout: 'vertical',
                        align: 'right',
                        verticalAlign: 'middle',
                        itemStyle: { color: '#8358ff' }
                    }
                });
            } catch (error) {
                console.error('Error loading Highcharts:', error);
            }
        };

        loadHighcharts();
    }, [data]);

    if (!Highcharts) {
        return <div className="text-white">Initializing chart...</div>;
    }

    return (
      <div className="rounded-full w-full">
        {/* Chart */}
        <div style={{ height }}>
                <HighchartsReact
                    highcharts={Highcharts}
                    options={chartOptions}
                    containerProps={{ style: { height: '100%', width: '100%' } }}
                />
            </div>

        {/* Stats Section */}
        <div className="w-full">
          {/* Power Leg */}
          <div className="flex items-center justify-between py-4 border-b border-dashed border-[#313a6b]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center">
                <Image
                  src="/img/nftdark.png"
                  width={24}
                  height={24}
                  alt="Token Icon"
                  priority
                  className="hidden dark:block"
                />
                <Image
                  src="/img/nftlight.png"
                  width={24}
                  height={24}
                  alt="Token Icon"
                  priority
                  className="block dark:hidden"
                />
              </div>
              <div className="text-sm dark:text-jacarta-200 font-medium">
                Power Leg Total Staking
              </div>
            </div>

            <div>
              <div className="text-right text-2xl text-accent font-bold">
                {powerLeg?.tokens?.toFixed(2) || "0"}
              </div>
              <div className="text-right text-sm text-accent font-semibold">
                ${powerLeg?.amount?.toFixed(2) || "0"}
              </div>
            </div>
          </div>

          {/* Other Legs */}
          <div className="flex items-center justify-between py-4 border-b border-[#313a6b]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center">
                <Image
                  src="/img/nftdark.png"
                  width={24}
                  height={24}
                  alt="Token Icon"
                  priority
                  className="hidden dark:block"
                />
                <Image
                  src="/img/nftlight.png"
                  width={24}
                  height={24}
                  alt="Token Icon"
                  priority
                  className="block dark:hidden"
                />
              </div>
              <div className="text-sm dark:text-jacarta-200 font-medium">
                Other Legs Total Staking
              </div>
            </div>

            <div>
              <div className="text-right text-2xl text-accent font-bold">
                {otherLegsInfo?.tokens?.toFixed(2) || "0"}
              </div>
              <div className="text-right text-sm text-accent font-semibold">
                ${otherLegsInfo?.amount?.toFixed(2) || "0"}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
};

export default ProfileChart;
