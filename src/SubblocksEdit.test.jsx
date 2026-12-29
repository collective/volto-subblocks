import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import SubblocksEdit from './SubblocksEdit';

class Editor extends SubblocksEdit {
  static propTypes = {};

  render() {
    return this.renderAddBlockButton('Add block');
  }
}

it('assigns different ids to subblocks added in the same millisecond', () => {
  const clock = jest.spyOn(Date.prototype, 'getTime').mockReturnValue(123);
  let subblocks;
  const onChangeBlock = (block, data) => {
    subblocks = data.subblocks;
  };
  try {
    render(<Editor data={{}} selected onChangeBlock={onChangeBlock} />);
    const addButton = screen.getByRole('button', { name: 'Add block' });
    for (let i = 0; i < 4; i++) {
      fireEvent.click(addButton);
    }
    expect(subblocks).toHaveLength(5);
    expect(new Set(subblocks.map(({ id }) => id)).size).toBe(5);
  } finally {
    clock.mockRestore();
  }
});
