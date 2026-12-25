import React from 'react';
import { act, cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import SubblocksEdit from './SubblocksEdit';

class Edit extends SubblocksEdit {
  render() {
    return (
      <ul>
        {this.state.subblocks.map((subblock) => (
          <li key={subblock.id}>{subblock.id}</li>
        ))}
      </ul>
    );
  }
}

const renderEdit = (subblocks) => {
  const onChangeBlock = vi.fn();
  const ref = React.createRef();
  const result = render(
    <Edit
      ref={ref}
      block="block-1"
      data={{ '@type': 'form', subblocks }}
      onChangeBlock={onChangeBlock}
      selected={false}
    />,
  );
  return { ...result, edit: ref.current, onChangeBlock };
};

const ids = (container) =>
  [...container.querySelectorAll('li')].map((li) => li.textContent);

afterEach(cleanup);

describe('SubblocksEdit', () => {
  it('renders the subblocks of the block data', () => {
    const { container, onChangeBlock } = renderEdit([{ id: 'a' }, { id: 'b' }]);

    expect(ids(container)).toEqual(['a', 'b']);
    expect(onChangeBlock).not.toHaveBeenCalled();
  });

  it('adds a subblock with an id when there is none', () => {
    const { container, onChangeBlock } = renderEdit(undefined);

    expect(onChangeBlock).toHaveBeenCalledTimes(1);
    const [block, data] = onChangeBlock.mock.calls[0];
    expect(block).toBe('block-1');
    expect(data.subblocks).toHaveLength(1);
    expect(data.subblocks[0].id).toEqual(expect.any(String));
    expect(ids(container)).toEqual([data.subblocks[0].id]);
  });

  it('moves a subblock', () => {
    const { container, edit, onChangeBlock } = renderEdit([
      { id: 'a' },
      { id: 'b' },
      { id: 'c' },
    ]);

    act(() => edit.onMoveSubblock(2, 0));

    expect(onChangeBlock).toHaveBeenCalledWith('block-1', {
      '@type': 'form',
      subblocks: [{ id: 'c' }, { id: 'a' }, { id: 'b' }],
    });
    expect(ids(container)).toEqual(['c', 'a', 'b']);
  });

  it('deletes a subblock', () => {
    const { container, edit, onChangeBlock } = renderEdit([
      { id: 'a' },
      { id: 'b' },
      { id: 'c' },
    ]);

    act(() => edit.deleteSubblock(1));

    expect(onChangeBlock).toHaveBeenCalledWith('block-1', {
      '@type': 'form',
      subblocks: [{ id: 'a' }, { id: 'c' }],
    });
    expect(ids(container)).toEqual(['a', 'c']);
  });

  it('changes a subblock', () => {
    const { edit, onChangeBlock } = renderEdit([{ id: 'a' }, { id: 'b' }]);

    act(() => edit.onChangeSubblocks(1, { id: 'b', label: 'Name' }));

    const [, data] = onChangeBlock.mock.calls[0];
    expect(data.subblocks).toEqual([{ id: 'a' }, { id: 'b', label: 'Name' }]);
    expect(data.lastChange).toEqual(expect.any(Number));
  });

  it('ignores a change that changes nothing', () => {
    const { edit, onChangeBlock } = renderEdit([{ id: 'a' }]);

    act(() => edit.onChangeSubblocks(0, { id: 'a' }));

    expect(onChangeBlock).not.toHaveBeenCalled();
  });
});
