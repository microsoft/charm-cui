// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { CuiButton, CuiTooltip } from '../../../dist/react/index.js';
import { CuiIcon } from '../../../dist/react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('cui-tooltip');

const meta: Meta<typeof CuiTooltip> = {
  title: 'Components/Tooltip',
  component: CuiTooltip,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CuiTooltip | typeof reactArgs>;

export const Default: Story = {
  render: args => <CuiTooltip {...args}>{args['default-slot']}</CuiTooltip>,
  args: {
    'default-slot': <CuiButton>Hover</CuiButton>,
    content: 'Example tooltip',
  },
};

export const Inverted: Story = {
  render: args => <CuiTooltip {...args}>{args['default-slot']}</CuiTooltip>,
  args: {
    appearance: 'inverted',
    'default-slot': <CuiButton>Hover</CuiButton>,
    content: 'Example inverted tooltip',
  },
};

export const WithArrow: Story = {
  render: args => <CuiTooltip {...args}>{args['default-slot']}</CuiTooltip>,
  args: {
    arrow: true,
    'default-slot': <CuiButton>Hover</CuiButton>,
    content: 'Example tooltip with an arrow',
  },
};

export const Styled: Story = {
  render: args => (
    <CuiTooltip
      {...args}
      style={{
        '--tooltip-bg-color': 'var(--brand-background)',
        color: 'var(--neutral-foreground-inverted)',
      }}
      content="Styled"
    >
      {args['default-slot']}
    </CuiTooltip>
  ),
  args: {
    arrow: true,
    'default-slot': <CuiButton>Hover</CuiButton>,
  },
};

export const Controlled: Story = {
  render: () => {
    const [visible, setVisible] = React.useState(false);

    return (
      <CuiTooltip open={visible} trigger="manual" content="The visibility is controlled through parent component state">
        <CuiButton onFocus={() => setVisible(true)} onBlur={() => setVisible(false)}>
          Hover
        </CuiButton>
      </CuiTooltip>
    );
  },
};

export const Positioning: Story = {
  render: args => {
    const placements = [
      'top-start',
      'top',
      'top-end',
      'bottom-start',
      'bottom',
      'bottom-end',
      'start-top',
      'start',
      'start-bottom',
      'end-top',
      'end',
      'end-bottom',
    ];
    return (
      <div style={{ padding: '25px' }}>
        {placements.map(placement => (
          <CuiTooltip {...args} arrow content={placement} placement={placement}>
            <CuiButton>{placement}</CuiButton>
          </CuiTooltip>
        ))}
      </div>
    );
  },
};

export const Icon: Story = {
  render: args => (
    <div>
      <p>
        This is an icon with a Tooltip to show extra information
        <CuiTooltip {...args}>{args['default-slot']}</CuiTooltip>
      </p>
    </div>
  ),
  args: {
    arrow: true,
    'default-slot': <CuiIcon name="info" label="More information" tabIndex={0}></CuiIcon>,
    content: 'Content must never contain focusable elements.',
  },
};
