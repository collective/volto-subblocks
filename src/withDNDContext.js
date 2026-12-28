import React from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';
import getSubblockId from './subblockId';

const withDNDContext = (Component) => {
  const DNDComponent = (props) => {
    // The same list that onMoveSubblock of SubblocksEdit reorders.
    const items = (props.data?.subblocks || []).map(getSubblockId);

    const sensors = useSensors(
      useSensor(PointerSensor),
      useSensor(KeyboardSensor, {
        coordinateGetter: sortableKeyboardCoordinates,
      }),
    );

    const handleDragEnd = ({ active, over }) => {
      if (!over || active.id === over.id) {
        return;
      }

      // Positions in items, not the index props of the subblocks: an add-on
      // may render the subblocks in another order than data.subblocks.
      const fromIndex = items.indexOf(active.id);
      const toIndex = items.indexOf(over.id);
      const onMoveSubblock = active.data.current?.onMoveSubblock;

      if (fromIndex >= 0 && toIndex >= 0 && onMoveSubblock) {
        onMoveSubblock(fromIndex, toIndex);
      }
    };

    return (
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={items} strategy={verticalListSortingStrategy}>
          <Component {...props} />
        </SortableContext>
      </DndContext>
    );
  };

  return DNDComponent;
};

export default withDNDContext;
