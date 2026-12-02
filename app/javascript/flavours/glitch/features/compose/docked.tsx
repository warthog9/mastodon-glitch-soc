import { useEffect } from 'react';

import {
  mountCompose,
  unmountCompose,
} from '@/flavours/glitch/actions/compose';
import { useConfirmBeforePageClose } from '@/flavours/glitch/hooks/useConfirmBeforePageClose';
import { selectComposerIsChanged } from '@/flavours/glitch/reducers/slices/composer';
import {
  createAppSelector,
  useAppDispatch,
  useAppSelector,
} from '@/flavours/glitch/store';

import { ComposeForm } from './form';

/**
 * Whether the composer holds anything worth cancelling: text, or a reply,
 * quote or edit in progress
 */
const selectComposerIsActive = createAppSelector(
  [
    selectComposerIsChanged,
    (state) => state.compose.get('in_reply_to') as string | null,
    (state) => state.compose.get('quoted_status_id') as string | null,
    (state) => state.compose.get('id') as string | null,
  ],
  (isChanged, inReplyTo, quotedStatusId, id) =>
    isChanged || !!inReplyTo || !!quotedStatusId || !!id,
);

/**
 * Composer which is always visible, used as a column in the classic layout.
 *
 * It shares its state with the pop-up composer, so replying, quoting,
 * editing and "New post" all fill and focus this form instead.
 *
 * While there is something to cancel, the composer header is shown so that
 * its close button can be used to discard the post, reply, quote or edit.
 */
export const DockedComposer: React.FC<{ className?: string }> = ({
  className,
}) => {
  const dispatch = useAppDispatch();
  const isComposerChanged = useAppSelector(selectComposerIsChanged);
  const isComposerActive = useAppSelector(selectComposerIsActive);

  useConfirmBeforePageClose(isComposerChanged);

  useEffect(() => {
    dispatch(mountCompose());

    return () => {
      dispatch(unmountCompose());
    };
  }, [dispatch]);

  return (
    <ComposeForm
      headless
      showHeader={isComposerActive}
      noMinimize
      className={className}
    />
  );
};
