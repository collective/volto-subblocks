// The id of a subblock in the SortableContext of withDNDContext, and in the
// useSortable of injectDNDSubblocks: both must use this, or the dragged
// subblock is not found in the list.
const getSubblockId = (subblock, index) => subblock?.id || `subblock-${index}`;

export default getSubblockId;
