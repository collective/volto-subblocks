import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Subblock from './Subblock';

const makeSubblock = (props = {}) => ({
  props,
  onFocus: vi.fn(),
  renderDNDButton: () => <button type="button">drag</button>,
  renderDeleteButton: () => <button type="button">delete</button>,
});

afterEach(cleanup);

describe('Subblock', () => {
  it('renders the content with drag and delete buttons', () => {
    render(
      <Subblock subblock={makeSubblock()} className="field">
        content
      </Subblock>,
    );

    const element = screen.getByText('content');
    expect(element.className).toBe('single-block subblock-draggable field');
    expect(screen.getByText('drag')).toBeTruthy();
    expect(screen.getByText('delete')).toBeTruthy();
  });

  it('has no drag button when it is not draggable', () => {
    render(
      <Subblock subblock={makeSubblock()} draggable={false}>
        content
      </Subblock>,
    );

    expect(screen.getByText('content').className).toBe('single-block');
    expect(screen.queryByText('drag')).toBeNull();
    expect(screen.getByText('delete')).toBeTruthy();
  });

  it('sets the node of the subblock', () => {
    const subblock = makeSubblock();
    render(<Subblock subblock={subblock}>content</Subblock>);

    expect(subblock.node).toBe(screen.getByText('content'));
  });

  it('marks the subblock that is being dragged', () => {
    render(
      <Subblock subblock={makeSubblock({ isDragging: true })}>
        content
      </Subblock>,
    );

    expect(screen.getByText('content').classList).toContain('isDragging');
  });

  it('focuses the subblock on click', () => {
    const subblock = makeSubblock();
    render(<Subblock subblock={subblock}>content</Subblock>);

    fireEvent.click(screen.getByText('content'));

    expect(subblock.onFocus).toHaveBeenCalled();
  });

  it('wraps the element with the drag and drop connectors', () => {
    const connectDragPreview = vi.fn((element) =>
      React.cloneElement(element, { 'data-preview': 'yes' }),
    );
    const connectDropTarget = vi.fn((element) => element);
    render(
      <Subblock
        subblock={makeSubblock({ connectDragPreview, connectDropTarget })}
      >
        content
      </Subblock>,
    );

    expect(connectDragPreview).toHaveBeenCalledTimes(1);
    expect(connectDropTarget).toHaveBeenCalledTimes(1);
    expect(screen.getByText('content').dataset.preview).toBe('yes');
  });
});
