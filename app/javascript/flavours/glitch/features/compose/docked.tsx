import { useEffect } from 'react';

import {
  mountCompose,
  unmountCompose,
} from '@/flavours/glitch/actions/compose';
import { useConfirmBeforePageClose } from '@/flavours/glitch/hooks/useConfirmBeforePageClose';
import { selectComposerIsChanged } from '@/flavours/glitch/reducers/slices/composer';
import { useAppDispatch, useAppSelector } from '@/flavours/glitch/store';

import { ComposeForm } from './form';

/**
 * Composer which is always visible, used as a column in the classic layout.
 *
 * It shares its state with the pop-up composer, so replying, quoting,
 * editing and "New post" all fill and focus this form instead.
 */
export const DockedComposer: React.FC<{ className?: string }> = ({
  className,
}) => {
  const dispatch = useAppDispatch();
  const isComposerChanged = useAppSelector(selectComposerIsChanged);

  useConfirmBeforePageClose(isComposerChanged);

  useEffect(() => {
    dispatch(mountCompose());

    return () => {
      dispatch(unmountCompose());
    };
  }, [dispatch]);

  return <ComposeForm headless className={className} />;
};
